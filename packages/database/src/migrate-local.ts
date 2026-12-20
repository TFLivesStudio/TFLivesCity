import { migrateLocalDatabase } from './migrations.js';

try {
  await migrateLocalDatabase(process.env.TFLCITY_DATABASE_URL, 'tflcity_dev');
  console.log('TFLCity local migration journal verified and applied.');
} catch {
  // Credentials, driver raw errors, SQL and record data must not be printed.
  console.error(
    'Local migration failed. Verify the loopback dev URL, database state and migration journal; do not reset or edit applied migrations.',
  );
  process.exitCode = 1;
}
