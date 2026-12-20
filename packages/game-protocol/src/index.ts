import {
  fail,
  finite,
  integer,
  list,
  oneOf,
  parseId,
  parseRevision,
  record,
  stringMatching,
  unique,
} from '@tflcity/domain';
import type { CommandId, EntityId, ErrorCode, Id, RegionId } from '@tflcity/domain';

export const PROTOCOL_VERSION = 1 as const;
export const LIMITS = Object.freeze({
  clientFrameBytes: 4096,
  serverFrameBytes: 65536,
  entitiesPerUpdate: 256,
  coordinateMagnitude: 1000000,
});
type MessageId = Id<'message'>;
type BaselineId = Id<'baseline'>;
type Ticket = string;
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}
export interface EntityState {
  entityId: EntityId;
  position: Vector3;
  revision: number;
}
interface Envelope<T extends string, P> {
  protocolVersion: 1;
  messageType: T;
  messageId: MessageId;
  sequence: number;
  regionId: RegionId;
  payload: P;
}
interface ServerEnvelope<T extends string, P> extends Envelope<T, P> {
  serverTick: number;
  epoch: number;
  ackSeq: number;
}
export type ClientMessage =
  | Envelope<'Connect', { ticket: Ticket }>
  | Envelope<'InputMove', { intent: { x: number; z: number } }>
  | Envelope<'Interact', { entityId: EntityId; actionId: Id<'action'>; commandId: CommandId }>
  | Envelope<'Resync', { baselineId: BaselineId }>;
export type CommandResult =
  | { commandId: CommandId; status: 'applied'; revision: number }
  | { commandId: CommandId; status: 'rejected'; errorCode: ErrorCode };
export type ServerMessage =
  | ServerEnvelope<'Snapshot', { baselineId: BaselineId; entities: EntityState[] }>
  | ServerEnvelope<
      'Delta',
      {
        baselineId: BaselineId;
        nextBaselineId: BaselineId;
        upsert: EntityState[];
        remove: EntityId[];
      }
    >
  | ServerEnvelope<'CommandResult', CommandResult>
  | ServerEnvelope<
      'Transfer',
      { destinationRegionId: RegionId; ticket: Ticket; expiresAt: string }
    >;

import { HTTP_ERRORS, parseUtcTimestamp } from '@tflcity/domain';
const errorCodes = Object.keys(HTTP_ERRORS) as ErrorCode[];
const clientTypes = ['Connect', 'InputMove', 'Interact', 'Resync'] as const;
const serverTypes = ['Snapshot', 'Delta', 'CommandResult', 'Transfer'] as const;
const headerKeys = [
  'protocolVersion',
  'messageType',
  'messageId',
  'sequence',
  'regionId',
  'payload',
] as const;
const serverKeys = [...headerKeys, 'serverTick', 'epoch', 'ackSeq'] as const;

function envelope(value: unknown, server: boolean) {
  const input = record(value, 'frame', server ? serverKeys : headerKeys);
  if (input.protocolVersion !== PROTOCOL_VERSION) fail('INVALID_VALUE', 'frame.protocolVersion');
  return {
    input,
    header: {
      protocolVersion: PROTOCOL_VERSION,
      messageId: parseId(input.messageId, 'frame.messageId', 'message'),
      sequence: integer(input.sequence, 'frame.sequence'),
      regionId: parseId(input.regionId, 'frame.regionId', 'region'),
    },
  };
}
function parseTicket(value: unknown): Ticket {
  // Opaque, short-lived bearer value. Do not place in URL or logs; server must consume once.
  return stringMatching(value, 'payload.ticket', /[A-Za-z0-9_-]+/, 32, 512);
}
function parseVector(value: unknown, field: string): Vector3 {
  const input = record(value, field, ['x', 'y', 'z']);
  const max = LIMITS.coordinateMagnitude;
  return {
    x: finite(input.x, `${field}.x`, -max, max),
    y: finite(input.y, `${field}.y`, -max, max),
    z: finite(input.z, `${field}.z`, -max, max),
  };
}
function parseEntity(value: unknown, field: string): EntityState {
  const input = record(value, field, ['entityId', 'position', 'revision']);
  return {
    entityId: parseId(input.entityId, `${field}.entityId`, 'entity'),
    position: parseVector(input.position, `${field}.position`),
    revision: parseRevision(input.revision, `${field}.revision`),
  };
}
function parseEntities(value: unknown, field: string): EntityState[] {
  const entities = list(value, field, LIMITS.entitiesPerUpdate, parseEntity);
  unique(entities, (e) => e.entityId, field);
  return entities;
}
export function parseClientMessage(value: unknown): ClientMessage {
  const { input, header } = envelope(value, false);
  const messageType = oneOf(input.messageType, 'frame.messageType', clientTypes);
  switch (messageType) {
    case 'Connect': {
      const p = record(input.payload, 'payload', ['ticket']);
      return { ...header, messageType, payload: { ticket: parseTicket(p.ticket) } };
    }
    case 'InputMove': {
      const p = record(input.payload, 'payload', ['intent']);
      const vector = record(p.intent, 'payload.intent', ['x', 'z']);
      const x = finite(vector.x, 'payload.intent.x', -1, 1),
        z = finite(vector.z, 'payload.intent.z', -1, 1);
      // A diagonal may not request more than unit speed. Tiny epsilon tolerates rounding.
      if (Math.hypot(x, z) > 1 + 1e-9) fail('INVALID_VALUE', 'payload.intent');
      return { ...header, messageType, payload: { intent: { x, z } } };
    }
    case 'Interact': {
      const p = record(input.payload, 'payload', ['entityId', 'actionId', 'commandId']);
      return {
        ...header,
        messageType,
        payload: {
          entityId: parseId(p.entityId, 'payload.entityId', 'entity'),
          actionId: parseId(p.actionId, 'payload.actionId', 'action'),
          commandId: parseId(p.commandId, 'payload.commandId', 'command'),
        },
      };
    }
    case 'Resync': {
      const p = record(input.payload, 'payload', ['baselineId']);
      return {
        ...header,
        messageType,
        payload: { baselineId: parseId(p.baselineId, 'payload.baselineId', 'baseline') },
      };
    }
  }
}
export function parseServerMessage(value: unknown): ServerMessage {
  const { input, header } = envelope(value, true);
  const serverHeader = {
    ...header,
    serverTick: integer(input.serverTick, 'frame.serverTick'),
    epoch: integer(input.epoch, 'frame.epoch', 1),
    ackSeq: integer(input.ackSeq, 'frame.ackSeq'),
  };
  const messageType = oneOf(input.messageType, 'frame.messageType', serverTypes);
  switch (messageType) {
    case 'Snapshot': {
      const p = record(input.payload, 'payload', ['baselineId', 'entities']);
      return {
        ...serverHeader,
        messageType,
        payload: {
          baselineId: parseId(p.baselineId, 'payload.baselineId', 'baseline'),
          entities: parseEntities(p.entities, 'payload.entities'),
        },
      };
    }
    case 'Delta': {
      const p = record(input.payload, 'payload', [
        'baselineId',
        'nextBaselineId',
        'upsert',
        'remove',
      ]);
      const baselineId = parseId(p.baselineId, 'payload.baselineId', 'baseline'),
        nextBaselineId = parseId(p.nextBaselineId, 'payload.nextBaselineId', 'baseline');
      if (baselineId === nextBaselineId) fail('INVALID_VALUE', 'payload.nextBaselineId');
      const upsert = parseEntities(p.upsert, 'payload.upsert');
      const remove = list(p.remove, 'payload.remove', LIMITS.entitiesPerUpdate, (item, field) =>
        parseId(item, field, 'entity'),
      );
      if (upsert.length + remove.length > LIMITS.entitiesPerUpdate)
        fail('LIMIT_EXCEEDED', 'payload');
      unique([...upsert.map((e) => e.entityId), ...remove], (id) => id, 'payload');
      return {
        ...serverHeader,
        messageType,
        payload: { baselineId, nextBaselineId, upsert, remove },
      };
    }
    case 'CommandResult': {
      const p = record(
        input.payload,
        'payload',
        ['commandId', 'status'],
        ['revision', 'errorCode'],
      );
      const commandId = parseId(p.commandId, 'payload.commandId', 'command');
      const status = oneOf(p.status, 'payload.status', ['applied', 'rejected']);
      if (status === 'applied') {
        if (Object.hasOwn(p, 'errorCode')) fail('UNKNOWN_FIELD', 'payload');
        return {
          ...serverHeader,
          messageType,
          payload: { commandId, status, revision: parseRevision(p.revision, 'payload.revision') },
        };
      }
      if (Object.hasOwn(p, 'revision')) fail('UNKNOWN_FIELD', 'payload');
      return {
        ...serverHeader,
        messageType,
        payload: {
          commandId,
          status,
          errorCode: oneOf(p.errorCode, 'payload.errorCode', errorCodes),
        },
      };
    }
    case 'Transfer': {
      const p = record(input.payload, 'payload', ['destinationRegionId', 'ticket', 'expiresAt']);
      const destinationRegionId = parseId(
        p.destinationRegionId,
        'payload.destinationRegionId',
        'region',
      );
      if (destinationRegionId === header.regionId)
        fail('INVALID_VALUE', 'payload.destinationRegionId');
      return {
        ...serverHeader,
        messageType,
        payload: {
          destinationRegionId,
          ticket: parseTicket(p.ticket),
          expiresAt: parseUtcTimestamp(p.expiresAt, 'payload.expiresAt'),
        },
      };
    }
  }
}
/** Call with a TEXT frame; the transport must also enforce a pre-decompression size cap. */
function decode(text: unknown, maxBytes: number): unknown {
  if (typeof text !== 'string') fail('INVALID_TYPE', 'frame');
  if (text.length > maxBytes || new TextEncoder().encode(text).byteLength > maxBytes)
    fail('LIMIT_EXCEEDED', 'frame');
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return fail('INVALID_VALUE', 'frame');
  }
}
export function decodeClientFrame(text: unknown): ClientMessage {
  return parseClientMessage(decode(text, LIMITS.clientFrameBytes));
}
export function decodeServerFrame(text: unknown): ServerMessage {
  return parseServerMessage(decode(text, LIMITS.serverFrameBytes));
}
export function encodeClientFrame(message: ClientMessage): string {
  const text = JSON.stringify(parseClientMessage(message));
  decodeClientFrame(text);
  return text;
}
export function encodeServerFrame(message: ServerMessage): string {
  const text = JSON.stringify(parseServerMessage(message));
  decodeServerFrame(text);
  return text;
}
