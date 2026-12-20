import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { localPoolConfig } from './local-config.js';
import type { LocalDatabase } from './local-config.js';
import * as schema from './schema.js';

/** The caller receives DB and explicit close; only backend code may import this package. */
export function createLocalDatabase(
  url: unknown,
  database: LocalDatabase = 'tflcity_dev',
  onPoolError: () => void = () => {},
) {
  const pool = new Pool(localPoolConfig(url, database));
  // Prevent an unhandled background error. Do not emit driver details/credentials.
  pool.on('error', () => onPoolError());
  const db = drizzle(pool, { schema });
  return { db, pool, close: () => pool.end() };
}
