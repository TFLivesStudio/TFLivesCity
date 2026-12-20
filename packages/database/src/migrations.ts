import { readMigrationFiles } from 'drizzle-orm/migrator';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { fileURLToPath } from 'node:url';
import { createLocalDatabase } from './connection.js';
import type { LocalDatabase } from './local-config.js';

export const migrationConfig = {
  migrationsFolder: fileURLToPath(new URL('../migrations/', import.meta.url)),
  migrationsSchema: 'tflcity_migrations',
  migrationsTable: 'history',
};

export interface MigrationHistoryEntry {
  hash: string;
  created_at: string;
}

/** Refuse edited, missing, reordered or unknown applied migrations. Forward-only. */
export function assertMigrationHistory(
  applied: readonly MigrationHistoryEntry[],
  complete = false,
): void {
  const expected = readMigrationFiles(migrationConfig);
  if (
    expected.length === 0 ||
    expected.some(
      (m, i) =>
        !Number.isSafeInteger(m.folderMillis) ||
        m.folderMillis <= (expected[i - 1]?.folderMillis ?? 0),
    )
  ) {
    throw new Error('Migration journal is empty or not strictly chronological.');
  }
  if (applied.length > expected.length || (complete && applied.length !== expected.length)) {
    throw new Error('Migration history does not match the checked-in journal.');
  }
  for (const [i, row] of applied.entries()) {
    const entry = expected[i];
    if (!entry || row.hash !== entry.hash || row.created_at !== String(entry.folderMillis)) {
      throw new Error(
        'Applied migration history differs from checked-in SQL. Do not rewrite an applied migration.',
      );
    }
  }
}

/**
 * Only the explicitly selected loopback local DB. Serialize migration attempts on one
 * checked-out connection. Drizzle runs the SQL migrations and history inserts in a transaction.
 */
export async function migrateLocalDatabase(
  url: unknown,
  database: LocalDatabase = 'tflcity_dev',
): Promise<void> {
  const connection = createLocalDatabase(url, database);
  try {
    const client = await connection.pool.connect();
    try {
      const identity = await client.query<{ current_database: string }>(
        'select current_database()',
      );
      if (identity.rows[0]?.current_database !== database)
        throw new Error('Database identity mismatch.');
      const lock = await client.query<{ locked: boolean }>(
        'select pg_try_advisory_lock(124671233, 6) as locked',
      );
      if (lock.rows[0]?.locked !== true)
        throw new Error('Another migration is running; retry later.');
      const readHistory = async (): Promise<MigrationHistoryEntry[]> => {
        const exists = await client.query<{ history: string | null; app: string | null }>(
          "select to_regclass('tflcity_migrations.history')::text as history, to_regnamespace('tflcity')::text as app",
        );
        if (!exists.rows[0]?.history) {
          if (exists.rows[0]?.app)
            throw new Error('Application schema exists without migration history.');
          return [];
        }
        const result = await client.query<MigrationHistoryEntry>(
          'select hash, created_at::text from tflcity_migrations.history order by created_at, id',
        );
        if (result.rows.length > 0 && !exists.rows[0]?.app) {
          throw new Error('Migration history exists without the application schema.');
        }
        return result.rows;
      };
      assertMigrationHistory(await readHistory());
      await migrate(drizzle(client), migrationConfig);
      assertMigrationHistory(await readHistory(), true);
    } finally {
      // Discard this dedicated session, even on failure, to release its advisory lock.
      client.release(true);
    }
  } finally {
    await connection.close();
  }
}
