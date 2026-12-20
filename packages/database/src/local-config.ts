import type { PoolConfig } from 'pg';

export type LocalDatabase = 'tflcity_dev' | 'tflcity_test';

/** Only local phase-zero PostgreSQL; refuse remote hosts or ambiguous connection options. */
export function localPoolConfig(input: unknown, database: LocalDatabase): PoolConfig {
  const failure = () =>
    new Error(
      'Expected an explicit loopback PostgreSQL URL for the selected TFLCity local database.',
    );
  if (!['tflcity_dev', 'tflcity_test'].includes(database)) throw failure();
  if (typeof input !== 'string' || input.length > 4096 || input !== input.trim()) throw failure();
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw failure();
  }
  if (
    !['postgresql:', 'postgres:'].includes(url.protocol) ||
    !['127.0.0.1', '[::1]'].includes(url.hostname) ||
    url.pathname !== `/${database}` ||
    url.search ||
    url.hash ||
    !url.username ||
    !url.password ||
    !url.port
  ) {
    throw failure();
  }
  let user: string;
  let password: string;
  try {
    user = decodeURIComponent(url.username);
    password = decodeURIComponent(url.password);
  } catch {
    throw failure();
  }
  const port = Number(url.port);
  if (
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535 ||
    !/^[a-zA-Z0-9_]+$/.test(user) ||
    password.includes('\0') ||
    !password
  )
    throw failure();
  // Pass validated fields rather than an arbitrary connection string or implicit PG* environment.
  return {
    host: url.hostname === '[::1]' ? '::1' : '127.0.0.1',
    port,
    database,
    user,
    password,
    ssl: false, // loopback only; remote TLS config belongs to a later deployment task.
    max: 5,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 10_000,
    statement_timeout: 15_000,
    lock_timeout: 5_000,
    application_name: 'tflcity-local',
  };
}
