import { sql } from "drizzle-orm";
import { integer, real, sqliteTable, text, index, uniqueIndex } from "drizzle-orm/sqlite-core";

export const sourceVideos = sqliteTable("source_videos", {
  id: text("id").primaryKey(),
  provider: text("provider").notNull().default("youtube"),
  videoId: text("video_id").notNull(),
  canonicalUrl: text("canonical_url").notNull(),
  channelHandle: text("channel_handle").notNull().default("@meokse_pyeonsal"),
  title: text("title").notNull().default(""),
  description: text("description").notNull().default(""),
  processingStatus: text("processing_status").notNull().default("queued"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  videoIdUnique: uniqueIndex("uq_source_videos_video_id").on(table.videoId),
  statusIndex: index("idx_source_videos_processing_status").on(table.processingStatus),
}));

export const extractionJobs = sqliteTable("extraction_jobs", {
  id: text("id").primaryKey(),
  sourceVideoId: text("source_video_id").notNull(),
  status: text("status").notNull().default("queued"),
  currentStage: text("current_stage").notNull().default("source_captured"),
  attempts: integer("attempts").notNull().default(0),
  errorMessage: text("error_message"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  sourceIndex: index("idx_extraction_jobs_source_video_id").on(table.sourceVideoId),
  statusIndex: index("idx_extraction_jobs_status").on(table.status),
}));

export const recipeCandidates = sqliteTable("recipe_candidates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  sourceVideoId: text("source_video_id").notNull(),
  jobId: text("job_id").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull().default(""),
  ingredientsJson: text("ingredients_json").notNull().default("[]"),
  stepsJson: text("steps_json").notNull().default("[]"),
  evidenceJson: text("evidence_json").notNull().default("[]"),
  confidence: real("confidence").notNull().default(0),
  reviewStatus: text("review_status").notNull().default("needs_review"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  sourceIndex: index("idx_recipe_candidates_source_video_id").on(table.sourceVideoId),
  reviewIndex: index("idx_recipe_candidates_review_status").on(table.reviewStatus),
}));

export const recipeEvidence = sqliteTable("recipe_evidence", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  candidateId: integer("candidate_id").notNull(),
  sourceType: text("source_type").notNull(),
  sourceLocator: text("source_locator").notNull().default(""),
  excerpt: text("excerpt").notNull(),
  confidence: real("confidence").notNull().default(0),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => ({
  candidateIndex: index("idx_recipe_evidence_candidate_id").on(table.candidateId),
}));
