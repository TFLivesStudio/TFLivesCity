import { describe, expect, it } from 'vitest';
import { checkHealth } from './health';

describe('health response', () => {
  it('only accepts the expected real service response', async () => {
    const request: typeof fetch = async () =>
      new Response(JSON.stringify({ status: 'ok', service: 'tflcity-api' }), { status: 200 });
    expect(await checkHealth(request)).toBe('online');
  });

  it('rejects unsuccessful, invalid and unavailable responses', async () => {
    const error: typeof fetch = async () => new Response('{}', { status: 502 });
    const wrong: typeof fetch = async () =>
      new Response(JSON.stringify({ status: 'ok', service: 'other' }));
    const unavailable: typeof fetch = async () => {
      throw new Error('network error');
    };
    expect(await checkHealth(error)).toBe('offline');
    expect(await checkHealth(wrong)).toBe('offline');
    expect(await checkHealth(unavailable)).toBe('offline');
  });
});
