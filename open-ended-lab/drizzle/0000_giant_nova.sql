CREATE TABLE "study_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"course" text NOT NULL,
	"title" text NOT NULL,
	"meeting" text NOT NULL,
	"seats" integer NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "seats_range" CHECK ("study_groups"."seats" between 1 and 20)
);
