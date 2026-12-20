import { parseId } from './primitives.js';
import type { RequestId } from './primitives.js';
import { fail, integer, oneOf, record, stringMatching } from './validation.js';

export const API_VERSION = 1 as const;
export const API_PREFIX = '/api/v1' as const;
export const HTTP_ERRORS = {
  INVALID_INPUT: { status: 400, message: 'Invalid request.' },
  UNAUTHENTICATED: { status: 401, message: 'Authentication required.' },
  FORBIDDEN: { status: 403, message: 'Operation not permitted.' },
  NOT_FOUND: { status: 404, message: 'Resource not found.' },
  CONFLICT: { status: 409, message: 'Request conflicts with current state.' },
  REVISION_MISMATCH: { status: 412, message: 'Resource revision has changed.' },
  RULE_VIOLATION: { status: 422, message: 'Request violates a business rule.' },
  RATE_LIMITED: { status: 429, message: 'Too many requests.' },
  INTERNAL: { status: 500, message: 'Unexpected server error.' },
  UNAVAILABLE: { status: 503, message: 'Service temporarily unavailable.' },
} as const;
export type ErrorCode = keyof typeof HTTP_ERRORS;
export interface ErrorEnvelope {
  code: ErrorCode;
  message: string;
  requestId: RequestId;
}
const codes = Object.keys(HTTP_ERRORS) as ErrorCode[];
export function makeError(code: ErrorCode, requestId: unknown): ErrorEnvelope {
  const known = oneOf(code, 'code', codes);
  return {
    code: known,
    message: HTTP_ERRORS[known].message,
    requestId: parseId(requestId, 'requestId', 'request'),
  };
}
export function parseErrorEnvelope(value: unknown): ErrorEnvelope {
  const input = record(value, 'error', ['code', 'message', 'requestId']);
  const code = oneOf(input.code, 'error.code', codes);
  const safe = makeError(code, input.requestId);
  if (input.message !== safe.message) fail('INVALID_VALUE', 'error.message');
  return safe;
}
export interface PageRequest {
  limit: number;
  cursor?: string;
}
export function parsePageRequest(value: unknown): PageRequest {
  const input = record(value, 'page', [], ['limit', 'cursor']);
  const limit = Object.hasOwn(input, 'limit') ? integer(input.limit, 'page.limit', 1, 100) : 25;
  return Object.hasOwn(input, 'cursor')
    ? { limit, cursor: stringMatching(input.cursor, 'page.cursor', /[A-Za-z0-9_-]+/, 1, 512) }
    : { limit };
}
export type Route = {
  method: 'GET' | 'POST';
  path: `/${string}`;
  idempotency: 'required' | 'none';
  revision: 'required' | 'none';
};
/** Candidate route inventory; declarations are not live endpoints or grants. */
export const routes = {
  setAppearance: {
    method: 'POST',
    path: '/citizens/me/appearance',
    idempotency: 'none',
    revision: 'required',
  },
  claimStarter: {
    method: 'POST',
    path: '/parcels/starter/claim',
    idempotency: 'required',
    revision: 'none',
  },
  build: {
    method: 'POST',
    path: '/properties/{id}/build-commands',
    idempotency: 'required',
    revision: 'required',
  },
  inventory: { method: 'GET', path: '/inventory/me', idempotency: 'none', revision: 'none' },
  openTrade: { method: 'POST', path: '/trades', idempotency: 'required', revision: 'none' },
  acceptTrade: {
    method: 'POST',
    path: '/trades/{id}/accept',
    idempotency: 'required',
    revision: 'required',
  },
  cancelTrade: {
    method: 'POST',
    path: '/trades/{id}/cancel',
    idempotency: 'required',
    revision: 'required',
  },
  invite: {
    method: 'POST',
    path: '/organizations/{id}/invitations',
    idempotency: 'required',
    revision: 'none',
  },
  acceptInvite: {
    method: 'POST',
    path: '/invitations/{token}/accept',
    idempotency: 'required',
    revision: 'none',
  },
  project: {
    method: 'POST',
    path: '/organizations/{id}/projects',
    idempotency: 'required',
    revision: 'none',
  },
  task: {
    method: 'POST',
    path: '/organizations/{id}/tasks',
    idempotency: 'required',
    revision: 'none',
  },
  transition: {
    method: 'POST',
    path: '/tasks/{id}/transitions',
    idempotency: 'required',
    revision: 'required',
  },
  uploadIntent: {
    method: 'POST',
    path: '/attachments/upload-intent',
    idempotency: 'required',
    revision: 'none',
  },
  friendRequest: {
    method: 'POST',
    path: '/social/friend-requests',
    idempotency: 'required',
    revision: 'none',
  },
  block: { method: 'POST', path: '/social/blocks', idempotency: 'required', revision: 'none' },
  report: { method: 'POST', path: '/reports', idempotency: 'required', revision: 'none' },
  aiRequest: { method: 'POST', path: '/ai/requests', idempotency: 'required', revision: 'none' },
} as const satisfies Record<string, Route>;
