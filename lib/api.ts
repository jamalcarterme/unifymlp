export const BASE = process.env.NEXT_PUBLIC_API_URL ?? '';
// Fill these from your backend routes. Blank = feature shows "not connected".
export const EP = {
  login: '', register: '', google: '', me: '', logout: '',
  stats: '', materials: '', generate: '', job: '', // job: use :id
};
export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  if (!path) throw new Error('This feature is not connected to the backend yet.');
  const json = typeof init.body === 'string';
  const r = await fetch(BASE + path, { credentials: 'include', ...init, headers: json ? { 'Content-Type': 'application/json' } : undefined });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || data.error || `Request failed (${r.status})`);
  return data;
}
