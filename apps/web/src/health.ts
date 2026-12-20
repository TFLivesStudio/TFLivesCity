export type ServiceState = 'checking' | 'online' | 'offline';

export async function checkHealth(
  request: typeof fetch = fetch,
  signal?: AbortSignal,
): Promise<'online' | 'offline'> {
  try {
    const response = await request('/api/health', {
      cache: 'no-store',
      ...(signal ? { signal } : {}),
    });
    if (!response.ok) return 'offline';
    const value: unknown = await response.json();
    if (
      typeof value === 'object' &&
      value !== null &&
      'status' in value &&
      value.status === 'ok' &&
      'service' in value &&
      value.service === 'tflcity-api'
    ) {
      return 'online';
    }
  } catch {
    // An unreachable or invalid response must never be shown as online.
  }
  return 'offline';
}
