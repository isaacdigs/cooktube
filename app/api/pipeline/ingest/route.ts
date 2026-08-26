import { eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { extractionJobs, sourceVideos } from "../../../../db/schema";

function extractYouTubeId(value: string) {
  try {
    const url = new URL(value.trim());
    if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
    if (url.searchParams.get("v")) return url.searchParams.get("v");
    const match = url.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({})) as { url?: string; title?: string; description?: string; channelHandle?: string };
  const videoId = body.url ? extractYouTubeId(body.url) : null;
  if (!videoId) return Response.json({ error: "Enter a valid YouTube video, Short, or live URL." }, { status: 400 });

  try {
    const db = getDb();
    const source = {
      id: `yt_${videoId}`,
      provider: "youtube",
      videoId,
      canonicalUrl: `https://www.youtube.com/watch?v=${videoId}`,
      channelHandle: body.channelHandle || "@meokse_pyeonsal",
      title: body.title || `YouTube source ${videoId}`,
      description: body.description || "",
      processingStatus: "queued",
      updatedAt: new Date().toISOString(),
    };

    await db.insert(sourceVideos).values(source).onConflictDoUpdate({
      target: sourceVideos.videoId,
      set: {
        canonicalUrl: source.canonicalUrl,
        channelHandle: source.channelHandle,
        title: source.title,
        description: source.description,
        updatedAt: source.updatedAt,
      },
    });

    const job = { id: crypto.randomUUID(), sourceVideoId: source.id, status: "queued", currentStage: "source_captured", attempts: 0 };
    await db.insert(extractionJobs).values(job);
    const [savedSource] = await db.select().from(sourceVideos).where(eq(sourceVideos.id, source.id)).limit(1);
    return Response.json({ source: savedSource, job }, { status: 201 });
  } catch (error) {
    console.error("pipeline ingest failed", error);
    return Response.json({ error: "The pipeline database is not connected yet." }, { status: 503 });
  }
}
