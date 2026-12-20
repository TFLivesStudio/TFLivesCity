import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ContractError } from '@tflcity/domain';
import {
  LIMITS,
  decodeClientFrame,
  decodeServerFrame,
  encodeClientFrame,
  encodeServerFrame,
  parseClientMessage,
  parseServerMessage,
} from '../dist/index.js';
const invalid = (fn, field) =>
  assert.throws(fn, (e) => e instanceof ContractError && (!field || e.field === field));
const frame = (messageType, payload) => ({
  protocolVersion: 1,
  messageType,
  messageId: 'msg-1',
  sequence: 1,
  regionId: 'plaza',
  payload,
});
const server = (messageType, payload) => ({
  ...frame(messageType, payload),
  serverTick: 10,
  epoch: 1,
  ackSeq: 0,
});
const entity = { entityId: 'e1', position: { x: 1, y: 0, z: 2 }, revision: 0 };
const ticket = 'a'.repeat(32);
test('all client variants round-trip through actual JSON frames', () => {
  for (const input of [
    frame('Connect', { ticket }),
    frame('InputMove', { intent: { x: 0.6, z: 0.8 } }),
    frame('Interact', { entityId: 'e1', actionId: 'sit', commandId: 'cmd-1' }),
    frame('Resync', { baselineId: 'b1' }),
  ])
    assert.deepEqual(decodeClientFrame(encodeClientFrame(input)), input);
});
test('all server variants round-trip through actual JSON frames', () => {
  for (const input of [
    server('Snapshot', { baselineId: 'b1', entities: [entity] }),
    server('Delta', { baselineId: 'b1', nextBaselineId: 'b2', upsert: [entity], remove: ['e2'] }),
    server('CommandResult', { commandId: 'cmd-1', status: 'applied', revision: 2 }),
    server('CommandResult', { commandId: 'cmd-1', status: 'rejected', errorCode: 'FORBIDDEN' }),
    server('Transfer', {
      destinationRegionId: 'interior-1',
      ticket,
      expiresAt: '2026-12-20T01:00:00.000Z',
    }),
  ])
    assert.deepEqual(decodeServerFrame(encodeServerFrame(input)), input);
});
test('unsupported versions, wrong direction, unknown fields and unsafe sequences are rejected', () => {
  const move = frame('InputMove', { intent: { x: 0, z: 0 } });
  for (const input of [
    { ...move, protocolVersion: 2 },
    { ...move, sequence: -1 },
    { ...move, sequence: Number.MAX_SAFE_INTEGER + 1 },
    { ...move, sequence: '1' },
    { ...move, actorId: 'other' },
    JSON.parse(JSON.stringify(move).replace('"sequence":1', '"sequence":1,"__proto__":{}')),
    server('Snapshot', { baselineId: 'b1', entities: [] }),
  ])
    invalid(() => parseClientMessage(input));
  invalid(() => parseServerMessage(move));
});
test('movement only carries normalized intent; client cannot inject coordinates, balance or epoch', () => {
  for (const intent of [
    { x: 1, z: 1 },
    { x: 2, z: 0 },
    { x: NaN, z: 0 },
    { x: 0, z: Infinity },
    { x: '1', z: 0 },
    { x: 0, z: 0, y: 100 },
  ])
    invalid(() => parseClientMessage(frame('InputMove', { intent })));
  invalid(() =>
    parseClientMessage(
      frame('InputMove', { intent: { x: 0, z: 0 }, position: { x: 100, y: 0, z: 0 } }),
    ),
  );
  invalid(() =>
    parseClientMessage({ ...frame('InputMove', { intent: { x: 0, z: 0 } }), epoch: 1 }),
  );
  invalid(() =>
    parseClientMessage(
      frame('Interact', { entityId: 'e1', actionId: 'sit', commandId: 'c1', balance: 123 }),
    ),
  );
});
test('decoder rejects malformed, nontext, oversized and multibyte frames prior to parsing', () => {
  for (const input of [
    '{',
    null,
    new Uint8Array([1]),
    'null',
    '[]',
    ' '.repeat(LIMITS.clientFrameBytes + 1),
    'é'.repeat(LIMITS.clientFrameBytes),
  ])
    invalid(() => decodeClientFrame(input));
  invalid(() => decodeServerFrame(' '.repeat(LIMITS.serverFrameBytes + 1)));
});
test('snapshots reject duplicate entity IDs, out-of-range positions and private fields', () => {
  for (const entities of [
    [entity, entity],
    [{ ...entity, position: { x: LIMITS.coordinateMagnitude + 1, y: 0, z: 0 } }],
    [{ ...entity, accountId: 'private' }],
    Array.from({ length: LIMITS.entitiesPerUpdate + 1 }, (_, i) => ({
      ...entity,
      entityId: 'e' + i,
    })),
    new Array(1),
  ])
    invalid(() => parseServerMessage(server('Snapshot', { baselineId: 'b1', entities })));
  invalid(() =>
    parseServerMessage({ ...server('Snapshot', { baselineId: 'b1', entities: [] }), epoch: 0 }),
  );
});
test('delta requires distinct baselines and no duplicates across removals/upserts', () => {
  for (const payload of [
    { baselineId: 'b1', nextBaselineId: 'b1', upsert: [], remove: [] },
    { baselineId: 'b1', nextBaselineId: 'b2', upsert: [entity], remove: ['e1'] },
    { baselineId: 'b1', nextBaselineId: 'b2', upsert: [], remove: ['e2', 'e2'] },
    {
      baselineId: 'b1',
      nextBaselineId: 'b2',
      upsert: [entity],
      remove: Array.from({ length: LIMITS.entitiesPerUpdate }, (_, i) => 'r' + i),
    },
  ])
    invalid(() => parseServerMessage(server('Delta', payload)));
});
test('command results cannot mix success and failure payloads or leak arbitrary messages', () => {
  for (const payload of [
    { commandId: 'c', status: 'applied', errorCode: 'FORBIDDEN', revision: 1 },
    { commandId: 'c', status: 'rejected', revision: 1, errorCode: 'FORBIDDEN' },
    { commandId: 'c', status: 'applied' },
    { commandId: 'c', status: 'rejected', errorCode: 'sql://secret' },
  ])
    invalid(() => parseServerMessage(server('CommandResult', payload)));
});
test('connection and transfer tickets are bounded; transfer targets a different region', () => {
  for (const value of ['short', 'a'.repeat(513), 'a'.repeat(32) + '\n'])
    invalid(() => parseClientMessage(frame('Connect', { ticket: value })));
  invalid(() =>
    parseServerMessage(
      server('Transfer', {
        destinationRegionId: 'plaza',
        ticket,
        expiresAt: '2026-12-20T01:00:00.000Z',
      }),
    ),
  );
});
