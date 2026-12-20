import { sql } from 'drizzle-orm';
import {
  bigint,
  boolean,
  check,
  foreignKey,
  index,
  integer,
  jsonb,
  pgSchema,
  primaryKey,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const tflcity = pgSchema('tflcity');
const createdAt = () => timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const revision = () => bigint('revision', { mode: 'number' }).default(0).notNull();

export const accounts = tflcity.table(
  'accounts',
  {
    id: uuid('account_id').defaultRandom().primaryKey(),
    usernameNormalized: varchar('username_normalized', { length: 128 }).notNull(),
    displayName: varchar('display_name', { length: 128 }).notNull(),
    status: varchar('status', { length: 16 }).default('pending').notNull(),
    ageBand: varchar('age_band', { length: 16 }).default('unknown').notNull(),
    ageVerifiedAt: timestamp('age_verified_at', { withTimezone: true }),
    revision: revision(),
    createdAt: createdAt(),
  },
  (t) => [
    unique('accounts_username_unique').on(t.usernameNormalized),
    check(
      'accounts_username_normalized',
      sql`length(${t.usernameNormalized}) > 0 and ${t.usernameNormalized} = lower(${t.usernameNormalized})`,
    ),
    check('accounts_display_name_nonblank', sql`length(btrim(${t.displayName})) > 0`),
    check(
      'accounts_status_valid',
      sql`${t.status} in ('pending', 'active', 'suspended', 'closed')`,
    ),
    check('accounts_age_band_valid', sql`${t.ageBand} in ('unknown', '16-17', '18+')`),
    check(
      'accounts_age_evidence_consistent',
      sql`(${t.ageBand} = 'unknown') = (${t.ageVerifiedAt} is null)`,
    ),
    check(
      'accounts_active_requires_age_evidence',
      sql`${t.status} <> 'active' or ${t.ageVerifiedAt} is not null`,
    ),
    check('accounts_revision_valid', sql`${t.revision} between 0 and 9007199254740991`),
  ],
);

export const organizations = tflcity.table(
  'organizations',
  {
    id: uuid('organization_id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 160 }).notNull(),
    revision: revision(),
    createdAt: createdAt(),
  },
  (t) => [
    check('organizations_name_nonblank', sql`length(btrim(${t.name})) > 0`),
    check('organizations_revision_valid', sql`${t.revision} between 0 and 9007199254740991`),
  ],
);

export const memberships = tflcity.table(
  'memberships',
  {
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'restrict' }),
    accountId: uuid('account_id')
      .notNull()
      .references(() => accounts.id, { onDelete: 'restrict' }),
    state: varchar('state', { length: 16 }).default('pending').notNull(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    revision: revision(),
    createdAt: createdAt(),
  },
  (t) => [
    primaryKey({ name: 'memberships_pk', columns: [t.organizationId, t.accountId] }),
    index('memberships_account_idx').on(t.accountId, t.organizationId),
    check('memberships_state_valid', sql`${t.state} in ('pending', 'active', 'revoked')`),
    check(
      'memberships_revocation_consistent',
      sql`(${t.state} = 'revoked') = (${t.revokedAt} is not null)`,
    ),
    check('memberships_revision_valid', sql`${t.revision} between 0 and 9007199254740991`),
  ],
);

export const departments = tflcity.table(
  'departments',
  {
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'restrict' }),
    id: uuid('department_id').defaultRandom().notNull(),
    name: varchar('name', { length: 160 }).notNull(),
    revision: revision(),
    createdAt: createdAt(),
  },
  (t) => [
    primaryKey({ name: 'departments_pk', columns: [t.organizationId, t.id] }),
    check('departments_name_nonblank', sql`length(btrim(${t.name})) > 0`),
    check('departments_revision_valid', sql`${t.revision} between 0 and 9007199254740991`),
  ],
);

export const departmentMemberships = tflcity.table(
  'department_memberships',
  {
    organizationId: uuid('organization_id').notNull(),
    accountId: uuid('account_id').notNull(),
    departmentId: uuid('department_id').notNull(),
    isPrimary: boolean('is_primary').default(false).notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    primaryKey({
      name: 'department_memberships_pk',
      columns: [t.organizationId, t.accountId, t.departmentId],
    }),
    foreignKey({
      name: 'department_memberships_member_fk',
      columns: [t.organizationId, t.accountId],
      foreignColumns: [memberships.organizationId, memberships.accountId],
    }).onDelete('restrict'),
    foreignKey({
      name: 'department_memberships_department_fk',
      columns: [t.organizationId, t.departmentId],
      foreignColumns: [departments.organizationId, departments.id],
    }).onDelete('restrict'),
    uniqueIndex('department_memberships_one_primary')
      .on(t.organizationId, t.accountId)
      .where(sql`${t.isPrimary}`),
    index('department_memberships_department_idx').on(t.organizationId, t.departmentId),
  ],
);

/** Storage foundation only. No event publisher or automatic grant of permissions. */
export const outbox = tflcity.table(
  'outbox',
  {
    eventId: uuid('event_id').defaultRandom().primaryKey(),
    schemaVersion: integer('schema_version').default(1).notNull(),
    aggregateId: uuid('aggregate_id').notNull(),
    aggregateVersion: bigint('aggregate_version', { mode: 'number' }).notNull(),
    eventType: varchar('event_type', { length: 128 }).notNull(),
    scopeKind: varchar('scope_kind', { length: 16 }).notNull(),
    organizationId: uuid('organization_id').references(() => organizations.id, {
      onDelete: 'restrict',
    }),
    payload: jsonb('payload').$type<Record<string, unknown>>().notNull(),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).defaultNow().notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
  },
  (t) => [
    check('outbox_schema_version_valid', sql`${t.schemaVersion} > 0`),
    check(
      'outbox_aggregate_version_valid',
      sql`${t.aggregateVersion} between 0 and 9007199254740991`,
    ),
    check('outbox_event_type_nonblank', sql`length(btrim(${t.eventType})) > 0`),
    check(
      'outbox_scope_valid',
      sql`(${t.scopeKind} = 'world' and ${t.organizationId} is null) or (${t.scopeKind} = 'organization' and ${t.organizationId} is not null)`,
    ),
    check(
      'outbox_professional_event_scoped',
      sql`${t.eventType} not in ('MembershipRevoked', 'TaskTransitioned') or ${t.scopeKind} = 'organization'`,
    ),
    check('outbox_payload_object', sql`jsonb_typeof(${t.payload}) = 'object'`),
    check(
      'outbox_publication_after_event',
      sql`${t.publishedAt} is null or ${t.publishedAt} >= ${t.occurredAt}`,
    ),
    index('outbox_pending_idx')
      .on(t.occurredAt, t.eventId)
      .where(sql`${t.publishedAt} is null`),
    index('outbox_organization_idx').on(t.organizationId, t.occurredAt),
  ],
);
