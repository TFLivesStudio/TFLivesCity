import { defineConfig } from 'drizzle-kit';

// Offline generation/check only. Never use drizzle-kit push on this project.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema.ts',
  out: './migrations',
  strict: true,
});
