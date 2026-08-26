import { eq } from "drizzle-orm";
import { env } from "cloudflare:workers";
import { getDb } from "../../../../../../db";
import { extractionJobs, recipeCandidates, recipeEvidence, sourceVideos } from "../../../../../../db/schema";

type EvidenceBody = { transcript?: string; description?: string; pinnedComment?: string; comments?: string[]; sourceTitle?: string };

function evidenceText(body: EvidenceBody, source: typeof sourceVideos.$inferSelect) {
  return [
    `SOURCE TITLE:\n${body.sourceTitle || source.title}`,
    `VIDEO DESCRIPTION:\n${body.description || source.description || "(not provided)"}`,
    `TRANSCRIPT / CAPTIONS:\n${body.transcript || "(not provided)"}`,
    `PINNED COMMENT:\n${body.pinnedComment || "(not provided)"}`,
    `OTHER COMMENTS:\n${body.comments?.join("\n---\n") || "(not provided)"}`,
  ].join("\n\n");
}

const extractionSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    recipes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          summary: { type: "string" },
          servings: { type: "string" },
          confidence: { type: "number" },
          ingredients: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                name: { type: "string" }, quantity: { type: "string" }, unit: { type: "string" }, prep: { type: "string" }, evidence: { type: "array", items: { type: "string" } },
              },
              required: ["name", "quantity", "unit", "prep", "evidence"],
            },
          },
          steps: { type: "array", items: { type: "string" } },
          evidence: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: { sourceType: { type: "string" }, locator: { type: "string" }, quote: { type: "string" } },
              required: ["sourceType", "locator", "quote"],
            },
          },
        },
        required: ["title", "summary", "servings", "confidence", "ingredients", "steps", "evidence"],
      },
    },
    notes: { type: "array", items: { type: "string" } },
  },
  required: ["recipes", "notes"],
};

function readOutputJson(response: { output_text?: string; output?: Array<{ content?: Array<{ text?: string }> }> }) {
  if (response.output_text) return JSON.parse(response.output_text);
  const text = response.output?.flatMap((item) => item.content || []).find((item) => item.text)?.text;
  if (!text) throw new Error("The extraction model returned no structured output.");
  return JSON.parse(text);
}

export async function POST(request: Request, context: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await context.params;
  const body = await request.json().catch(() => ({})) as EvidenceBody;

  try {
    const db = getDb();
    const [job] = await db.select().from(extractionJobs).where(eq(extractionJobs.id, jobId)).limit(1);
    if (!job) return Response.json({ error: "Extraction job not found." }, { status: 404 });
    const [source] = await db.select().from(sourceVideos).where(eq(sourceVideos.id, job.sourceVideoId)).limit(1);
    if (!source) return Response.json({ error: "Source video not found." }, { status: 404 });

    await db.update(extractionJobs).set({ status: "processing", currentStage: "evidence_collected", attempts: job.attempts + 1, updatedAt: new Date().toISOString() }).where(eq(extractionJobs.id, jobId));

    if (!env.OPENAI_API_KEY) {
      await db.update(extractionJobs).set({ status: "blocked", currentStage: "awaiting_configuration", errorMessage: "Add OPENAI_API_KEY and a transcript provider before running AI extraction.", updatedAt: new Date().toISOString() }).where(eq(extractionJobs.id, jobId));
      await db.update(sourceVideos).set({ processingStatus: "needs_configuration", updatedAt: new Date().toISOString() }).where(eq(sourceVideos.id, source.id));
      return Response.json({ error: "AI extraction is not configured yet.", jobId }, { status: 424 });
    }

    const prompt = `You are a careful recipe extraction system. Convert the supplied YouTube evidence into one or more cookable recipe candidates. A single video may contain multiple distinct dishes, sauces, sides, or variations: split them into separate recipes when the evidence supports that. Improve vague titles using the dish evidence, but never invent facts. Preserve unknown quantities as empty strings. Every ingredient and recipe claim must be grounded in evidence; include a short quote or timestamp locator. Use a confidence score from 0 to 1. Return only the requested JSON schema.\n\n${evidenceText(body, source)}`;
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-5.4-mini", store: false, input: prompt, text: { format: { type: "json_schema", name: "recipe_extraction", strict: true, schema: extractionSchema } } }),
    });
    if (!response.ok) throw new Error(`OpenAI request failed with ${response.status}`);
    const result = readOutputJson(await response.json());

    await db.delete(recipeCandidates).where(eq(recipeCandidates.jobId, jobId));
    for (const candidate of result.recipes || []) {
      const inserted = await db.insert(recipeCandidates).values({ sourceVideoId: source.id, jobId, title: candidate.title, summary: candidate.summary, ingredientsJson: JSON.stringify(candidate.ingredients), stepsJson: JSON.stringify(candidate.steps), evidenceJson: JSON.stringify(candidate.evidence), confidence: candidate.confidence, reviewStatus: candidate.confidence >= 0.85 ? "ready_for_review" : "needs_review" }).returning({ id: recipeCandidates.id });
      const candidateId = inserted[0]?.id;
      if (candidateId) for (const evidence of candidate.evidence || []) await db.insert(recipeEvidence).values({ candidateId, sourceType: evidence.sourceType, sourceLocator: evidence.locator, excerpt: evidence.quote, confidence: candidate.confidence });
    }
    const status = result.recipes?.length ? "completed" : "needs_review";
    await db.update(extractionJobs).set({ status, currentStage: "recipes_extracted", errorMessage: null, updatedAt: new Date().toISOString() }).where(eq(extractionJobs.id, jobId));
    await db.update(sourceVideos).set({ processingStatus: status, updatedAt: new Date().toISOString() }).where(eq(sourceVideos.id, source.id));
    return Response.json({ jobId, status, recipes: result.recipes || [], notes: result.notes || [] });
  } catch (error) {
    console.error("pipeline extraction failed", error);
    try {
      const db = getDb();
      await db.update(extractionJobs).set({ status: "failed", currentStage: "error", errorMessage: error instanceof Error ? error.message : "Extraction failed", updatedAt: new Date().toISOString() }).where(eq(extractionJobs.id, jobId));
    } catch { /* preserve the original failure response */ }
    return Response.json({ error: "Extraction failed. Check the job evidence and configuration." }, { status: 502 });
  }
}
