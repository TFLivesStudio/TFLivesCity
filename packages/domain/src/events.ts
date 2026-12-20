import { parseId, parseRevision, parseUtcTimestamp } from './primitives.js';
import type { Id, OrganizationId } from './primitives.js';
import { fail, oneOf, record } from './validation.js';

export type EventScope =
  { kind: 'world' } | { kind: 'organization'; organizationId: OrganizationId };
const eventTypes = [
  'ParcelClaimed',
  'InventoryMoved',
  'TradeSettled',
  'MembershipRevoked',
  'TaskTransitioned',
  'MessageReported',
] as const;
export type EventType = (typeof eventTypes)[number];
/** Metadata only. Module-owned payload schemas are required before publishing/consuming events. */
export interface EventMetadata {
  schemaVersion: 1;
  eventId: Id<'event'>;
  eventType: EventType;
  aggregateId: Id<'aggregate'>;
  aggregateVersion: number;
  occurredAt: string;
  scope: EventScope;
}
export function parseEventScope(value: unknown): EventScope {
  const input = record(value, 'scope', ['kind'], ['organizationId']);
  const kind = oneOf(input.kind, 'scope.kind', ['world', 'organization']);
  if (kind === 'world') {
    if (Object.hasOwn(input, 'organizationId')) fail('UNKNOWN_FIELD', 'scope');
    return { kind };
  }
  if (!Object.hasOwn(input, 'organizationId')) fail('MISSING_FIELD', 'scope.organizationId');
  return {
    kind,
    organizationId: parseId(input.organizationId, 'scope.organizationId', 'organization'),
  };
}
export function parseEventMetadata(value: unknown): EventMetadata {
  const input = record(value, 'event', [
    'schemaVersion',
    'eventId',
    'eventType',
    'aggregateId',
    'aggregateVersion',
    'occurredAt',
    'scope',
  ]);
  if (input.schemaVersion !== 1) fail('INVALID_VALUE', 'event.schemaVersion');
  const eventType = oneOf(input.eventType, 'event.eventType', eventTypes);
  const scope = parseEventScope(input.scope);
  if (
    (eventType === 'MembershipRevoked' || eventType === 'TaskTransitioned') &&
    scope.kind !== 'organization'
  )
    fail('INVALID_VALUE', 'event.scope');
  return {
    schemaVersion: 1,
    eventId: parseId(input.eventId, 'event.eventId', 'event'),
    eventType,
    aggregateId: parseId(input.aggregateId, 'event.aggregateId', 'aggregate'),
    aggregateVersion: parseRevision(input.aggregateVersion, 'event.aggregateVersion'),
    occurredAt: parseUtcTimestamp(input.occurredAt, 'event.occurredAt'),
    scope,
  };
}
