import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { eq, and } from 'drizzle-orm';
import * as foundation from '../dist/index.js';
import { hasSqlState, seedSynthetic } from './fixtures.mjs';

const {
  accounts,
  departments,
  departmentMemberships,
  memberships,
  organizations,
  outbox,
  migrationConfig,
  assertMigrationHistory,
  localPoolConfig,
} = foundation;
let directory;
let pg;
let db;
let fixture;

before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'tflcity-p006-'));
  pg = new PGlite(directory);
  await pg.waitReady;
  db = drizzle(pg, { schema: foundation });
  await migrate(db, migrationConfig);
  fixture = await seedSynthetic(db);
});
after(async () => {
  try {
    if (pg) await pg.close();
  } finally {
    if (directory) await rm(directory, { recursive: true, force: true });
  }
});

test('configuration accepts only explicit loopback dev/test URLs, without query parameters', () => {
  const config = localPoolConfig(
    'postgresql://local_user:fixture%21pass@127.0.0.1:55432/tflcity_dev',
    'tflcity_dev',
  );
  assert.equal(config.database, 'tflcity_dev');
  assert.equal(config.host, '127.0.0.1');
  assert.equal(config.port, 55432);
  assert.equal(config.password, 'fixture!pass');
  assert.equal(
    localPoolConfig('postgres://u:p@[::1]:55432/tflcity_test', 'tflcity_test').host,
    '::1',
  );
  for (const bad of [
    undefined,
    '',
    'postgres://u:p@example.com:5432/tflcity_dev',
    'postgres://u:p@127.0.0.1:5432/production',
    'postgres://u:p@127.0.0.1:5432/tflcity_test',
    'postgres://u:p@127.0.0.1/tflcity_dev',
    'postgres://u@127.0.0.1:5432/tflcity_dev',
    'postgres://u:p@127.0.0.1:5432/tflcity_dev?host=external',
    'postgres://u:p@127.0.0.1:5432/tflcity_dev#fragment',
    'postgres://bad%00:p@127.0.0.1:5432/tflcity_dev',
  ])
    assert.throws(() => localPoolConfig(bad, 'tflcity_dev'), /explicit loopback/);
  assert.throws(
    () => localPoolConfig('postgres://u:p@127.0.0.1:5432/production', 'production'),
    /explicit loopback/,
  );
});
test('SQL migration creates exactly six foundation tables and reruns without duplicating history or rows', async () => {
  const tables = await pg.query(
    "select tablename from pg_tables where schemaname='tflcity' order by tablename",
  );
  assert.deepEqual(
    tables.rows.map((r) => r.tablename),
    ['accounts', 'department_memberships', 'departments', 'memberships', 'organizations', 'outbox'],
  );
  await migrate(db, migrationConfig);
  const history = await pg.query(
    'select hash, created_at::text from tflcity_migrations.history order by created_at, id',
  );
  assert.equal(history.rows.length, 1);
  assertMigrationHistory(history.rows, true);
  assert.equal((await db.select().from(accounts)).length, 2);
});
test('migration history rejects checksum mismatch, missing complete history and unknown extra rows', async () => {
  const { rows } = await pg.query(
    'select hash, created_at::text from tflcity_migrations.history order by created_at, id',
  );
  assert.throws(() => assertMigrationHistory([{ ...rows[0], hash: '0'.repeat(64) }]), /differs/);
  assert.throws(() => assertMigrationHistory([], true), /does not match/);
  assert.throws(() => assertMigrationHistory([...rows, ...rows]), /does not match/);
  assert.throws(() => assertMigrationHistory([{ ...rows[0], created_at: '0' }]), /differs/);
});
test('fixture accounts are pending, unique normalized usernames and no implicit age verification', async () => {
  assert.equal(fixture.alice.status, 'pending');
  assert.equal(fixture.alice.ageBand, 'unknown');
  assert.equal(fixture.alice.ageVerifiedAt, null);
  await assert.rejects(
    db.insert(accounts).values({ usernameNormalized: 'fixture_alice', displayName: 'Duplicate' }),
    hasSqlState('23505'),
  );
  await assert.rejects(
    db.insert(accounts).values({ usernameNormalized: 'UPPER', displayName: 'Upper' }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db.insert(accounts).values({ usernameNormalized: 'fixture_blank', displayName: '  ' }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db
      .insert(accounts)
      .values({ usernameNormalized: 'fixture_active', displayName: 'Active', status: 'active' }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db
      .insert(accounts)
      .values({ usernameNormalized: 'fixture_age', displayName: 'Age', ageBand: '18+' }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db.insert(accounts).values({
      usernameNormalized: 'fixture_under',
      displayName: 'Under',
      ageBand: '15',
      ageVerifiedAt: new Date(),
    }),
    hasSqlState('23514'),
  );
});
test('safe integer revision limits are enforced by SQL even outside TypeScript', async () => {
  await assert.rejects(
    pg.query('update tflcity.accounts set revision = -1 where account_id = $1', [fixture.alice.id]),
    hasSqlState('23514'),
  );
  await assert.rejects(
    pg.query('update tflcity.accounts set revision = 9007199254740992 where account_id = $1', [
      fixture.alice.id,
    ]),
    hasSqlState('23514'),
  );
  const [row] = await db
    .update(accounts)
    .set({ revision: Number.MAX_SAFE_INTEGER })
    .where(eq(accounts.id, fixture.alice.id))
    .returning();
  assert.equal(row.revision, Number.MAX_SAFE_INTEGER);
});
test('two organizations and memberships cannot be cross-linked through department assignment', async () => {
  const { alice, bob, orgA, orgB, deptA, deptB } = fixture;
  await assert.rejects(
    db
      .insert(departmentMemberships)
      .values({ organizationId: orgA.id, accountId: bob.id, departmentId: deptA.id }),
    hasSqlState('23503'),
  );
  await assert.rejects(
    db
      .insert(departmentMemberships)
      .values({ organizationId: orgB.id, accountId: bob.id, departmentId: deptA.id }),
    hasSqlState('23503'),
  );
  await assert.rejects(
    db
      .insert(departmentMemberships)
      .values({ organizationId: orgA.id, accountId: alice.id, departmentId: deptB.id }),
    hasSqlState('23503'),
  );
  await db.insert(departmentMemberships).values({
    organizationId: orgA.id,
    accountId: alice.id,
    departmentId: deptA.id,
    isPrimary: true,
  });
  const rows = await db
    .select()
    .from(departmentMemberships)
    .where(eq(departmentMemberships.organizationId, orgA.id));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].accountId, alice.id);
});
test('same account can join two organizations, while duplicate membership and second primary department fail', async () => {
  const { alice, orgA, orgB, deptA2, deptB } = fixture;
  await db.insert(memberships).values({ organizationId: orgB.id, accountId: alice.id });
  await assert.rejects(
    db.insert(memberships).values({ organizationId: orgA.id, accountId: alice.id }),
    hasSqlState('23505'),
  );
  await assert.rejects(
    db.insert(departmentMemberships).values({
      organizationId: orgA.id,
      accountId: alice.id,
      departmentId: deptA2.id,
      isPrimary: true,
    }),
    hasSqlState('23505'),
  );
  await db
    .insert(departmentMemberships)
    .values({ organizationId: orgA.id, accountId: alice.id, departmentId: deptA2.id });
  await db.insert(departmentMemberships).values({
    organizationId: orgB.id,
    accountId: alice.id,
    departmentId: deptB.id,
    isPrimary: true,
  });
});
test('revocation record does not delete the citizen or grant access', async () => {
  const { alice, orgA, orgB } = fixture;
  const scope = and(eq(memberships.organizationId, orgA.id), eq(memberships.accountId, alice.id));
  await assert.rejects(
    db.update(memberships).set({ state: 'revoked' }).where(scope),
    hasSqlState('23514'),
  );
  await db.update(memberships).set({ state: 'revoked', revokedAt: new Date() }).where(scope);
  assert.equal((await db.select().from(accounts).where(eq(accounts.id, alice.id))).length, 1);
  const [other] = await db
    .select()
    .from(memberships)
    .where(and(eq(memberships.organizationId, orgB.id), eq(memberships.accountId, alice.id)));
  assert.equal(other.state, 'pending');
  // Cannot delete referenced accounts/organizations accidentally.
  await assert.rejects(db.delete(accounts).where(eq(accounts.id, alice.id)), hasSqlState('23001'));
  await assert.rejects(
    db.delete(organizations).where(eq(organizations.id, orgA.id)),
    hasSqlState('23001'),
  );
});
test('outbox enforces scope, organization reference and object payload', async () => {
  const base = {
    aggregateId: fixture.alice.id,
    aggregateVersion: 1,
    eventType: 'MembershipRevoked',
    scopeKind: 'organization',
    organizationId: fixture.orgA.id,
    payload: { fixture: true },
  };
  await assert.rejects(
    db.insert(outbox).values({ ...base, organizationId: null }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db.insert(outbox).values({ ...base, scopeKind: 'world', organizationId: null }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db.insert(outbox).values({ ...base, payload: 'private' }),
    hasSqlState('23514'),
  );
  await assert.rejects(
    db.insert(outbox).values({ ...base, organizationId: '00000000-0000-0000-0000-000000000000' }),
    hasSqlState('23503'),
  );
  const [entry] = await db.insert(outbox).values(base).returning();
  assert.equal(entry.publishedAt, null);
});
test('database transaction rolls back domain row and outbox row on failure', async () => {
  await assert.rejects(
    db.transaction(async (tx) => {
      const [org] = await tx.insert(organizations).values({ name: 'Fixture Rollback' }).returning();
      await tx.insert(outbox).values({
        aggregateId: org.id,
        aggregateVersion: 1,
        eventType: 'FixtureEvent',
        scopeKind: 'organization',
        organizationId: org.id,
        payload: { fixture: true },
      });
      throw new Error('intentional fixture rollback');
    }),
    /intentional fixture rollback/,
  );
  assert.equal(
    (await db.select().from(organizations).where(eq(organizations.name, 'Fixture Rollback')))
      .length,
    0,
  );
  assert.equal(
    (await db.select().from(outbox).where(eq(outbox.eventType, 'FixtureEvent'))).length,
    0,
  );
});
test('persistent PostgreSQL engine reopens the same files and retains committed data', async () => {
  await pg.close();
  pg = undefined;
  pg = new PGlite(directory);
  await pg.waitReady;
  db = drizzle(pg, { schema: foundation });
  const [stored] = await db.select().from(accounts).where(eq(accounts.id, fixture.alice.id));
  assert.equal(stored.usernameNormalized, 'fixture_alice');
  assert.equal(stored.revision, Number.MAX_SAFE_INTEGER);
  assert.equal((await db.select().from(departments)).length, 3);
  await migrate(db, migrationConfig);
  assert.equal(
    (await pg.query('select count(*)::int as count from tflcity_migrations.history')).rows[0].count,
    1,
  );
});
