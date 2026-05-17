const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5103';

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers = new Headers(options.headers ?? {});
  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Ошибка запроса');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
