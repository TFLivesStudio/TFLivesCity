/** Validation rejects unknown keys rather than silently stripping client-supplied authority. */
export type ValidationCode =
  'INVALID_TYPE' | 'INVALID_VALUE' | 'UNKNOWN_FIELD' | 'MISSING_FIELD' | 'LIMIT_EXCEEDED';
export class ContractError extends Error {
  constructor(
    public readonly code: ValidationCode,
    public readonly field: string,
  ) {
    super(`${code}: ${field}`);
    this.name = 'ContractError';
  }
}
export function fail(code: ValidationCode, field: string): never {
  throw new ContractError(code, field);
}
export function record(
  value: unknown,
  field: string,
  required: readonly string[],
  optional: readonly string[] = [],
): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value))
    fail('INVALID_TYPE', field);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) fail('INVALID_TYPE', field);
  const out = value as Record<string, unknown>;
  // Never echo a client-controlled unknown key (it may itself contain sensitive data).
  for (const key of Object.keys(out)) {
    if (!required.includes(key) && !optional.includes(key)) fail('UNKNOWN_FIELD', field);
  }
  for (const key of required)
    if (!Object.hasOwn(out, key)) fail('MISSING_FIELD', `${field}.${key}`);
  return out;
}
export function stringMatching(
  value: unknown,
  field: string,
  expression: RegExp,
  min: number,
  max: number,
): string {
  if (typeof value !== 'string') fail('INVALID_TYPE', field);
  // Check size before regex; require the whole string, including any final newline.
  if (value.length < min || value.length > max || expression.exec(value)?.[0] !== value)
    fail('INVALID_VALUE', field);
  return value;
}
export function integer(
  value: unknown,
  field: string,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
): number {
  if (typeof value !== 'number') fail('INVALID_TYPE', field);
  if (!Number.isSafeInteger(value) || value < min || value > max || Object.is(value, -0))
    fail('INVALID_VALUE', field);
  return value;
}
export function finite(value: unknown, field: string, min: number, max: number): number {
  if (typeof value !== 'number') fail('INVALID_TYPE', field);
  if (!Number.isFinite(value) || value < min || value > max) fail('INVALID_VALUE', field);
  return value;
}
export function oneOf<const T extends readonly string[]>(
  value: unknown,
  field: string,
  values: T,
): T[number] {
  if (typeof value !== 'string' || !values.includes(value)) fail('INVALID_VALUE', field);
  return value as T[number];
}
export function list<T>(
  value: unknown,
  field: string,
  max: number,
  parse: (item: unknown, field: string) => T,
): T[] {
  if (!Array.isArray(value)) fail('INVALID_TYPE', field);
  if (value.length > max) fail('LIMIT_EXCEEDED', field);
  // Array.from visits holes too, unlike map.
  return Array.from(value, (item, i) => parse(item, `${field}[${i}]`));
}
export function unique<T>(items: readonly T[], key: (item: T) => string, field: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    const id = key(item);
    if (seen.has(id)) fail('INVALID_VALUE', field);
    seen.add(id);
  }
}
