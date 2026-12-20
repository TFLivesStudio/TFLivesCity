import { fail, integer, stringMatching } from './validation.js';

declare const idBrand: unique symbol;
export type Id<Kind extends string> = string & { readonly [idBrand]: Kind };
export function parseId<Kind extends string>(value: unknown, field: string, kind: Kind): Id<Kind> {
  void kind; // Brand is compile-time only; parsing is NOT an ownership/authorization check.
  return stringMatching(value, field, /[A-Za-z0-9][A-Za-z0-9_-]*/, 1, 128) as Id<Kind>;
}
export type AccountId = Id<'account'>;
export type OrganizationId = Id<'organization'>;
export type RegionId = Id<'region'>;
export type EntityId = Id<'entity'>;
export type CommandId = Id<'command'>;
export type RequestId = Id<'request'>;
export type Revision = number;
export function parseRevision(value: unknown, field = 'revision'): Revision {
  return integer(value, field);
}

declare const tfcBrand: unique symbol;
export type TfcAmount = string & { readonly [tfcBrand]: true };
/** Candidate Alpha TFC integer wire format. No floating point, signs or coercion. */
export const MAX_TFC = 9223372036854775807n;
export function parseTfcAmount(value: unknown, field = 'amount'): TfcAmount {
  const text = stringMatching(value, field, /(?:0|[1-9][0-9]*)/, 1, 19);
  if (BigInt(text) > MAX_TFC) fail('INVALID_VALUE', field);
  return text as TfcAmount;
}
export function formatTfcAmount(value: bigint): TfcAmount {
  if (typeof value !== 'bigint' || value < 0n || value > MAX_TFC) fail('INVALID_VALUE', 'amount');
  return parseTfcAmount(value.toString());
}
export function parseIdempotencyKey(value: unknown, field = 'idempotencyKey'): string {
  return stringMatching(value, field, /[A-Za-z0-9_-]+/, 16, 128);
}
/** Canonical UTC timestamp with millisecond precision (server assigned for events). */
export function parseUtcTimestamp(value: unknown, field = 'occurredAt'): string {
  const text = stringMatching(
    value,
    field,
    /[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{3}Z/,
    24,
    24,
  );
  const date = new Date(text);
  if (!Number.isFinite(date.getTime()) || date.toISOString() !== text) fail('INVALID_VALUE', field);
  return text;
}
