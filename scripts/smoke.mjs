import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const apiPort = Number(process.env.SMOKE_API_PORT ?? 43101);
const webPort = Number(process.env.SMOKE_WEB_PORT ?? 43100);
const apiOrigin = `http://127.0.0.1:${apiPort}`;
const webOrigin = `http://127.0.0.1:${webPort}`;
const processes = [];

function start(script, args, cwd, env) {
  const process = spawn(globalThis.process.execPath, [script, ...args], {
    cwd,
    env: { ...globalThis.process.env, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  process.stdout.on('data', (data) => globalThis.process.stdout.write(data));
  process.stderr.on('data', (data) => globalThis.process.stderr.write(data));
  processes.push(process);
  return process;
}

async function waitForHttp(url, child) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (child.exitCode !== null) throw new Error(`Process exited before serving ${url}`);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(500) });
      if (response.ok) return response;
    } catch {
      // Startup may take a moment.
    }
    await sleep(200);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function stop(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const exited = once(child, 'exit');
  child.kill('SIGTERM');
  const result = await Promise.race([exited.then(() => true), sleep(3000, false)]);
  if (!result) {
    child.kill('SIGKILL');
    await exited;
  }
}

async function ensureUnused(origin) {
  try {
    await fetch(origin, { signal: AbortSignal.timeout(500) });
    throw new Error(`Smoke-test port already serves HTTP: ${origin}`);
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Smoke-test port')) throw error;
  }
}

try {
  await ensureUnused(apiOrigin);
  await ensureUnused(webOrigin);
  const api = start(resolve(root, 'apps/api/dist/main.js'), [], root, {
    HOST: '127.0.0.1',
    PORT: String(apiPort),
  });
  const direct = await waitForHttp(`${apiOrigin}/api/health`, api);
  assert.deepEqual(await direct.json(), { status: 'ok', service: 'tflcity-api' });

  const web = start(
    resolve(root, 'apps/web/node_modules/vite/bin/vite.js'),
    ['preview', '--host', '127.0.0.1', '--port', String(webPort), '--strictPort'],
    resolve(root, 'apps/web'),
    { TFLCITY_API_ORIGIN: apiOrigin },
  );
  const page = await waitForHttp(webOrigin, web);
  const html = await page.text();
  assert.match(html, /<title>TFLCity/);
  const script = html.match(/<script[^>]+src="([^"]+)"/);
  assert.ok(script?.[1], 'Built frontend JS asset was not referenced');
  const asset = await fetch(new URL(script[1], webOrigin));
  assert.equal(asset.status, 200);
  assert.match(asset.headers.get('content-type') ?? '', /javascript/);
  const proxied = await fetch(`${webOrigin}/api/health`);
  assert.equal(proxied.status, 200);
  assert.deepEqual(await proxied.json(), { status: 'ok', service: 'tflcity-api' });
  console.log('PASS: built web, JS asset, live API and web-to-API proxy');
} finally {
  await Promise.all(processes.map(stop));
}
