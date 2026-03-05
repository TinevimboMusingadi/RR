const API_BASE =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

function getToken(): string | null {
  return localStorage.getItem('rr_token');
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${path}`;
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers ?? {}),
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      ...(options.headers ?? {}),
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? 'Request failed');
  }

  return data as T;
}

export const authApi = {
  signup: (email: string, password: string, role: 'poster' | 'pro', name?: string) =>
    apiRequest<{ token: string; user: { id: string; email: string; role: string; name?: string } }>(
      '/api/auth/signup',
      {
        method: 'POST',
        body: JSON.stringify({ email, password, role, name }),
      }
    ),

  login: (email: string, password: string) =>
    apiRequest<{ token: string; user: { id: string; email: string; role: string; name?: string } }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    ),

  me: () =>
    apiRequest<{ user: { id: string; email: string; role: string; name?: string } }>(
      '/api/auth/me'
    ),
};

export const tasksApi = {
  list: () =>
    apiRequest<{ tasks: unknown[] }>('/api/tasks'),

  get: (id: string) =>
    apiRequest<unknown>(`/api/tasks/${id}`),

  create: (data: {
    title: string;
    description?: string;
    category: string;
    suburb?: string;
    budget?: string;
  }) =>
    apiRequest<unknown>('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};
