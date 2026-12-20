import assert from 'node:assert/strict';
import console from 'node:console';
import { test } from 'node:test';
import process from 'node:process';
import { eq } from 'drizzle-orm';
import {
  accounts,
  createLocalDatabase,
  departmentMemberships,
  migrateLocalDatabase,
  organizations,
  outbox,
} from '../dist/index.js';
import { hasSqlState, seedSynthetic } from './fixtures.mjs';

// Explicit opt-in. Refuse a nonempty DB rather than deleting existing data.
test('native PostgreSQL TCP: migrations, locking, concurrent uniqueness, tenant FK, atomic rollback and reconnect', async () => {
  const url = process.env.TFLCITY_TEST_DATABASE_URL;
  const connection = createLocalDatabase(url, 'tflcity_test');
  try {
    const { rows } = await connection.pool.query(
      "select current_database() as db, current_setting('server_version') as version, (select count(*)::int from information_schema.schemata where schema_name not in ('public','information_schema','pg_catalog') and schema_name not like 'pg_%') as schemas, (select count(*)::int from pg_tables where schemaname='public') as public_tables",
    );
    assert.equal(rows[0].db, 'tflcity_test');
    assert.equal(rows[0].schemas, 0, 'Use a fresh disposable database; no automatic reset.');
    assert.equal(rows[0].public_tables, 0);
    const lockClient = await connection.pool.connect();
    try {
      await lockClient.query('select pg_advisory_lock(124671233, 6)');
      await assert.rejects(migrateLocalDatabase(url, 'tflcity_test'), /Another migration/);
    } finally {
      lockClient.release(true);
    }
    await migrateLocalDatabase(url, 'tflcity_test');
    await migrateLocalDatabase(url, 'tflcity_test');
    const history = await connection.pool.query('select id, hash from tflcity_migrations.history');
    assert.equal(history.rows.length, 1);
    const { id, hash } = history.rows[0];
    // Modify only the disposable DB's history, prove refusal, restore it.
    try {
      await connection.pool.query('update tflcity_migrations.history set hash=$1 where id=$2', [
        '0'.repeat(64),
        id,
      ]);
      await assert.rejects(migrateLocalDatabase(url, 'tflcity_test'), /history differs/);
    } finally {
      await connection.pool.query('update tflcity_migrations.history set hash=$1 where id=$2', [
        hash,
        id,
      ]);
    }
    await migrateLocalDatabase(url, 'tflcity_test');
    const fixture = await seedSynthetic(connection.db);
    const create = () =>
      connection.db
        .insert(accounts)
        .values({ usernameNormalized: 'fixture_race', displayName: 'Fixture Race' })
        .returning();
    const results = await Promise.allSettled([create(), create()]);
    assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
    const failed = results.find((r) => r.status === 'rejected');
    assert.ok(failed && hasSqlState('23505')(failed.reason));
    await assert.rejects(
      connection.db.insert(departmentMemberships).values({
        organizationId: fixture.orgA.id,
        accountId: fixture.alice.id,
        departmentId: fixture.deptB.id,
      }),
      hasSqlState('23503'),
    );
    await assert.rejects(
      connection.db.transaction(async (tx) => {
        const [org] = await tx
          .insert(organizations)
          .values({ name: 'Fixture Native Rollback' })
          .returning();
        await tx.insert(outbox).values({
          aggregateId: org.id,
          aggregateVersion: 1,
          eventType: 'FixtureEvent',
          scopeKind: 'organization',
          organizationId: org.id,
          payload: { fixture: true },
        });
        throw new Error('fixture native rollback');
      }),
      /fixture native rollback/,
    );
    assert.equal(
      (
        await connection.db
          .select()
          .from(organizations)
          .where(eq(organizations.name, 'Fixture Native Rollback'))
      ).length,
      0,
    );
    assert.equal((await connection.db.select().from(outbox)).length, 0);
    const reopened = createLocalDatabase(url, 'tflcity_test');
    try {
      assert.equal(
        (await reopened.db.select().from(accounts).where(eq(accounts.id, fixture.alice.id)))[0]
          .usernameNormalized,
        'fixture_alice',
      );
    } finally {
      await reopened.close();
    }
    console.log('Verified native PostgreSQL version:', rows[0].version);
  } finally {
    await connection.close();
  }
});
