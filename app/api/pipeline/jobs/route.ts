import { desc, eq } from "drizzle-orm";
import { getDb } from "../../../../db";
import { extractionJobs, sourceVideos } from "../../../../db/schema";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db
      .select({
        id: extractionJobs.id,
        status: extractionJobs.status,
        currentStage: extractionJobs.currentStage,
        attempts: extractionJobs.attempts,
        errorMessage: extractionJobs.errorMessage,
        createdAt: extractionJobs.createdAt,
        updatedAt: extractionJobs.updatedAt,
        sourceVideoId: sourceVideos.id,
        title: sourceVideos.title,
        canonicalUrl: sourceVideos.canonicalUrl,
        channelHandle: sourceVideos.channelHandle,
        processingStatus: sourceVideos.processingStatus,
      })
      .from(extractionJobs)
      .innerJoin(sourceVideos, eq(extractionJobs.sourceVideoId, sourceVideos.id))
      .orderBy(desc(extractionJobs.createdAt))
      .limit(25);
    return Response.json({ jobs: rows });
  } catch (error) {
    console.error("pipeline jobs failed", error);
    return Response.json({ jobs: [], error: "The pipeline database is not connected yet." }, { status: 503 });
  }
}
