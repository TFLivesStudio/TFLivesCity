CREATE SCHEMA "tflcity";
--> statement-breakpoint
CREATE TABLE "tflcity"."accounts" (
	"account_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"username_normalized" varchar(128) NOT NULL,
	"display_name" varchar(128) NOT NULL,
	"status" varchar(16) DEFAULT 'pending' NOT NULL,
	"age_band" varchar(16) DEFAULT 'unknown' NOT NULL,
	"age_verified_at" timestamp with time zone,
	"revision" bigint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "accounts_username_unique" UNIQUE("username_normalized"),
	CONSTRAINT "accounts_username_normalized" CHECK (length("tflcity"."accounts"."username_normalized") > 0 and "tflcity"."accounts"."username_normalized" = lower("tflcity"."accounts"."username_normalized")),
	CONSTRAINT "accounts_display_name_nonblank" CHECK (length(btrim("tflcity"."accounts"."display_name")) > 0),
	CONSTRAINT "accounts_status_valid" CHECK ("tflcity"."accounts"."status" in ('pending', 'active', 'suspended', 'closed')),
	CONSTRAINT "accounts_age_band_valid" CHECK ("tflcity"."accounts"."age_band" in ('unknown', '16-17', '18+')),
	CONSTRAINT "accounts_age_evidence_consistent" CHECK (("tflcity"."accounts"."age_band" = 'unknown') = ("tflcity"."accounts"."age_verified_at" is null)),
	CONSTRAINT "accounts_active_requires_age_evidence" CHECK ("tflcity"."accounts"."status" <> 'active' or "tflcity"."accounts"."age_verified_at" is not null),
	CONSTRAINT "accounts_revision_valid" CHECK ("tflcity"."accounts"."revision" between 0 and 9007199254740991)
);
--> statement-breakpoint
CREATE TABLE "tflcity"."department_memberships" (
	"organization_id" uuid NOT NULL,
	"account_id" uuid NOT NULL,
	"department_id" uuid NOT NULL,
	"is_primary" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "department_memberships_pk" PRIMARY KEY("organization_id","account_id","department_id")
);
--> statement-breakpoint
CREATE TABLE "tflcity"."departments" (
	"organization_id" uuid NOT NULL,
	"department_id" uuid DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(160) NOT NULL,
	"revision" bigint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "departments_pk" PRIMARY KEY("organization_id","department_id"),
	CONSTRAINT "departments_name_nonblank" CHECK (length(btrim("tflcity"."departments"."name")) > 0),
	CONSTRAINT "departments_revision_valid" CHECK ("tflcity"."departments"."revision" between 0 and 9007199254740991)
);
--> statement-breakpoint
CREATE TABLE "tflcity"."memberships" (
	"organization_id" uuid NOT NULL,
	"account_id" uuid NOT NULL,
	"state" varchar(16) DEFAULT 'pending' NOT NULL,
	"revoked_at" timestamp with time zone,
	"revision" bigint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "memberships_pk" PRIMARY KEY("organization_id","account_id"),
	CONSTRAINT "memberships_state_valid" CHECK ("tflcity"."memberships"."state" in ('pending', 'active', 'revoked')),
	CONSTRAINT "memberships_revocation_consistent" CHECK (("tflcity"."memberships"."state" = 'revoked') = ("tflcity"."memberships"."revoked_at" is not null)),
	CONSTRAINT "memberships_revision_valid" CHECK ("tflcity"."memberships"."revision" between 0 and 9007199254740991)
);
--> statement-breakpoint
CREATE TABLE "tflcity"."organizations" (
	"organization_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(160) NOT NULL,
	"revision" bigint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "organizations_name_nonblank" CHECK (length(btrim("tflcity"."organizations"."name")) > 0),
	CONSTRAINT "organizations_revision_valid" CHECK ("tflcity"."organizations"."revision" between 0 and 9007199254740991)
);
--> statement-breakpoint
CREATE TABLE "tflcity"."outbox" (
	"event_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"schema_version" integer DEFAULT 1 NOT NULL,
	"aggregate_id" uuid NOT NULL,
	"aggregate_version" bigint NOT NULL,
	"event_type" varchar(128) NOT NULL,
	"scope_kind" varchar(16) NOT NULL,
	"organization_id" uuid,
	"payload" jsonb NOT NULL,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"published_at" timestamp with time zone,
	CONSTRAINT "outbox_schema_version_valid" CHECK ("tflcity"."outbox"."schema_version" > 0),
	CONSTRAINT "outbox_aggregate_version_valid" CHECK ("tflcity"."outbox"."aggregate_version" between 0 and 9007199254740991),
	CONSTRAINT "outbox_event_type_nonblank" CHECK (length(btrim("tflcity"."outbox"."event_type")) > 0),
	CONSTRAINT "outbox_scope_valid" CHECK (("tflcity"."outbox"."scope_kind" = 'world' and "tflcity"."outbox"."organization_id" is null) or ("tflcity"."outbox"."scope_kind" = 'organization' and "tflcity"."outbox"."organization_id" is not null)),
	CONSTRAINT "outbox_professional_event_scoped" CHECK ("tflcity"."outbox"."event_type" not in ('MembershipRevoked', 'TaskTransitioned') or "tflcity"."outbox"."scope_kind" = 'organization'),
	CONSTRAINT "outbox_payload_object" CHECK (jsonb_typeof("tflcity"."outbox"."payload") = 'object'),
	CONSTRAINT "outbox_publication_after_event" CHECK ("tflcity"."outbox"."published_at" is null or "tflcity"."outbox"."published_at" >= "tflcity"."outbox"."occurred_at")
);
--> statement-breakpoint
ALTER TABLE "tflcity"."department_memberships" ADD CONSTRAINT "department_memberships_member_fk" FOREIGN KEY ("organization_id","account_id") REFERENCES "tflcity"."memberships"("organization_id","account_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tflcity"."department_memberships" ADD CONSTRAINT "department_memberships_department_fk" FOREIGN KEY ("organization_id","department_id") REFERENCES "tflcity"."departments"("organization_id","department_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tflcity"."departments" ADD CONSTRAINT "departments_organization_id_organizations_organization_id_fk" FOREIGN KEY ("organization_id") REFERENCES "tflcity"."organizations"("organization_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tflcity"."memberships" ADD CONSTRAINT "memberships_organization_id_organizations_organization_id_fk" FOREIGN KEY ("organization_id") REFERENCES "tflcity"."organizations"("organization_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tflcity"."memberships" ADD CONSTRAINT "memberships_account_id_accounts_account_id_fk" FOREIGN KEY ("account_id") REFERENCES "tflcity"."accounts"("account_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tflcity"."outbox" ADD CONSTRAINT "outbox_organization_id_organizations_organization_id_fk" FOREIGN KEY ("organization_id") REFERENCES "tflcity"."organizations"("organization_id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "department_memberships_one_primary" ON "tflcity"."department_memberships" USING btree ("organization_id","account_id") WHERE "tflcity"."department_memberships"."is_primary";--> statement-breakpoint
CREATE INDEX "department_memberships_department_idx" ON "tflcity"."department_memberships" USING btree ("organization_id","department_id");--> statement-breakpoint
CREATE INDEX "memberships_account_idx" ON "tflcity"."memberships" USING btree ("account_id","organization_id");--> statement-breakpoint
CREATE INDEX "outbox_pending_idx" ON "tflcity"."outbox" USING btree ("occurred_at","event_id") WHERE "tflcity"."outbox"."published_at" is null;--> statement-breakpoint
CREATE INDEX "outbox_organization_idx" ON "tflcity"."outbox" USING btree ("organization_id","occurred_at");