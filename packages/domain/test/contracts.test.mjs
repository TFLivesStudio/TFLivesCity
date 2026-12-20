import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  API_PREFIX,
  ContractError,
  HTTP_ERRORS,
  MAX_TFC,
  formatTfcAmount,
  makeError,
  parseErrorEnvelope,
  parseEventMetadata,
  parseId,
  parseIdempotencyKey,
  parsePageRequest,
  parseRevision,
  parseTfcAmount,
  parseUtcTimestamp,
  routes,
} from '../dist/index.js';

const invalid = (fn, field) =>
  assert.throws(fn, (e) => e instanceof ContractError && (!field || e.field === field));

test('opaque identifiers, revisions and idempotency reject coercion and unsafe values', () => {
  assert.equal(parseId('abc_123', 'id', 'account'), 'abc_123');
  for (const value of [null, 12, 'a\n', '/account', '', '__proto__', 'a'.repeat(129)])
    invalid(() => parseId(value, 'id', 'account'), 'id');
  for (const value of [-1, -0, 1.5, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1, '1'])
    invalid(() => parseRevision(value));
  assert.equal(parseRevision(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER);
  assert.equal(parseIdempotencyKey('idempotency_0001'), 'idempotency_0001');
  for (const value of ['x', 'x'.repeat(129), 'x'.repeat(16) + '\n'])
    invalid(() => parseIdempotencyKey(value));
});
test('TFC decimal serialization is exact and canonical beyond JS safe integers', () => {
  for (const v of [0n, 1n, 9007199254740993n, MAX_TFC])
    assert.equal(BigInt(parseTfcAmount(formatTfcAmount(v))), v);
  for (const v of ['00', '-1', '+1', '1.0', '1e3', '1\n', ' 1', '9223372036854775808', 10, null])
    invalid(() => parseTfcAmount(v));
  invalid(() => formatTfcAmount(-1n));
  invalid(() => formatTfcAmount(MAX_TFC + 1n));
});
test('HTTP errors allow only known codes, fixed public text and opaque request ID', () => {
  for (const [code, { status, message }] of Object.entries(HTTP_ERRORS)) {
    assert.ok(status >= 400 && status <= 599);
    const result = makeError(code, 'request-1');
    assert.equal(result.message, message);
    assert.deepEqual(parseErrorEnvelope(JSON.parse(JSON.stringify(result))), result);
  }
  invalid(() => makeError('__proto__', 'r'));
  invalid(
    () => parseErrorEnvelope({ ...makeError('INTERNAL', 'r'), message: 'db://secret' }),
    'error.message',
  );
  invalid(() => parseErrorEnvelope({ ...makeError('INTERNAL', 'r'), stack: 'internal' }), 'error');
});
test('pagination is bounded and does not silently accept arbitrary keys', () => {
  assert.deepEqual(parsePageRequest({}), { limit: 25 });
  assert.deepEqual(parsePageRequest({ limit: 100, cursor: 'opaque_1' }), {
    limit: 100,
    cursor: 'opaque_1',
  });
  for (const v of [
    { limit: 0 },
    { limit: 101 },
    { limit: '10' },
    { cursor: '' },
    { cursor: 'a'.repeat(513) },
    { tenant: 'other' },
    JSON.parse('{"__proto__":{}}'),
    { limit: undefined },
  ])
    invalid(() => parsePageRequest(v));
});
test('timestamp is canonical and impossible calendar dates are rejected', () => {
  assert.equal(parseUtcTimestamp('2024-02-29T12:00:00.000Z'), '2024-02-29T12:00:00.000Z');
  for (const v of [
    '2025-02-29T12:00:00.000Z',
    '2024-01-01T00:00:00+01:00',
    '2024-01-01T00:00:00Z',
    '2024-01-01T24:00:00.000Z',
  ])
    invalid(() => parseUtcTimestamp(v));
});
test('event metadata isolates organization scope and rejects unversioned fields', () => {
  const event = {
    schemaVersion: 1,
    eventId: 'event-1',
    eventType: 'TaskTransitioned',
    aggregateId: 'task-1',
    aggregateVersion: 3,
    occurredAt: '2026-12-20T00:00:00.000Z',
    scope: { kind: 'organization', organizationId: 'org-1' },
  };
  assert.deepEqual(parseEventMetadata(event), event);
  for (const input of [
    { ...event, schemaVersion: 2 },
    { ...event, scope: { kind: 'world' } },
    { ...event, scope: { kind: 'organization' } },
    { ...event, scope: { kind: 'world', organizationId: 'x' } },
    { ...event, payload: { private: 'secret' } },
  ])
    invalid(() => parseEventMetadata(input));
});
test('route inventory is unique, versioned and excludes real payment/cashout', () => {
  assert.equal(API_PREFIX, '/api/v1');
  const all = Object.values(routes);
  assert.equal(all.length, 17);
  assert.equal(new Set(all.map((r) => r.method + ' ' + r.path)).size, all.length);
  assert.ok(all.every((r) => !/(payment|redemption|cashout|withdrawal)/i.test(r.path)));
  assert.equal(routes.claimStarter.idempotency, 'required');
  assert.equal(routes.acceptTrade.revision, 'required');
});
