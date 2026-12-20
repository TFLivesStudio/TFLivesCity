import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

test('the real API reports health and rejects unknown routes', async () => {
  const app = await createApp(false);
  try {
    await app.init();
    await app.getHttpAdapter().getInstance().ready();
    const response = await app.inject({ method: 'GET', url: '/api/health' });
    assert.equal(response.statusCode, 200);
    assert.deepEqual(response.json(), { status: 'ok', service: 'tflcity-api' });
    assert.equal(response.headers['cache-control'], 'no-store');
    const missing = await app.inject({ method: 'GET', url: '/api/not-implemented' });
    assert.equal(missing.statusCode, 404);
  } finally {
    await app.close();
  }
});
