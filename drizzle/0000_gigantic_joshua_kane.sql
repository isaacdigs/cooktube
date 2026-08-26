-- Idempotent on purpose: the D1 schema may already contain pipeline tables when a version is redeployed.
CREATE TABLE IF NOT EXISTS `extraction_jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`source_video_id` text NOT NULL,
	`status` text DEFAULT 'queued' NOT NULL,
	`current_stage` text DEFAULT 'source_captured' NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`error_message` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_extraction_jobs_source_video_id` ON `extraction_jobs` (`source_video_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_extraction_jobs_status` ON `extraction_jobs` (`status`);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `recipe_candidates` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`source_video_id` text NOT NULL,
	`job_id` text NOT NULL,
	`title` text NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`ingredients_json` text DEFAULT '[]' NOT NULL,
	`steps_json` text DEFAULT '[]' NOT NULL,
	`evidence_json` text DEFAULT '[]' NOT NULL,
	`confidence` real DEFAULT 0 NOT NULL,
	`review_status` text DEFAULT 'needs_review' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_recipe_candidates_source_video_id` ON `recipe_candidates` (`source_video_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_recipe_candidates_review_status` ON `recipe_candidates` (`review_status`);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `recipe_evidence` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`candidate_id` integer NOT NULL,
	`source_type` text NOT NULL,
	`source_locator` text DEFAULT '' NOT NULL,
	`excerpt` text NOT NULL,
	`confidence` real DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_recipe_evidence_candidate_id` ON `recipe_evidence` (`candidate_id`);--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `source_videos` (
	`id` text PRIMARY KEY NOT NULL,
	`provider` text DEFAULT 'youtube' NOT NULL,
	`video_id` text NOT NULL,
	`canonical_url` text NOT NULL,
	`channel_handle` text DEFAULT '@meokse_pyeonsal' NOT NULL,
	`title` text DEFAULT '' NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`processing_status` text DEFAULT 'queued' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `uq_source_videos_video_id` ON `source_videos` (`video_id`);--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `idx_source_videos_processing_status` ON `source_videos` (`processing_status`);
