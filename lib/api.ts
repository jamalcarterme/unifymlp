export const EP = {
  login: '/api/auth/login', register: '/api/auth/register', google: '/api/auth/google', me: '/api/auth/me', logout: '/api/auth/logout',
  stats: '/api/public/stats', plans: '/api/billing/plans', checkout: '/api/billing/checkout', verify: '/api/billing/verify',
  dashboard: '/api/dashboard', materials: '/api/materials', lyrics: '/api/lyrics', generate: '/api/songs', job: '/api/songs/jobs/:id',
  quizzes: '/api/quizzes', submit: '/api/quizzes/:id/submit', admin: '/api/admin',
};
// Anything that changes data shows the loader. `busy` overrides the message, or turns it off with false.
let waiting = 0;
const message = (path: string) => [['/auth/register', 'Creating your account'], ['/auth/login', 'Logging you in'], ['/auth/google', 'Signing you in'], ['/auth/logout', 'Logging you out'], ['/materials', 'Reading your notes'], ['/lyrics', 'Writing your lyrics'], ['/submit', 'Marking your answers'], ['/quizzes', 'Building your quiz'], ['/checkout', 'Opening payment'], ['/quiz', 'Building your quiz'], ['/api/study', 'Reading your pages'], ['/api/songs', 'Working on your song']].find(([k]) => path.includes(k))?.[1] ?? 'Please wait';
const announce = (text: string) => dispatchEvent(new CustomEvent('busy', { detail: text }));

async function waitFor(id: string): Promise<any> {
  for (let i = 0, missed = 0; i < 160; i++) {
    await new Promise(ok => setTimeout(ok, 3000));
    const j = await fetch(`/api/tasks/${id}`, { credentials: 'include' }).then(r => (r.ok ? r.json() : null)).catch(() => null);
    if (!j) { if (++missed > 10) break; continue; }
    missed = 0;
    if (j.error) throw new Error(j.error);
    if (j.done) return j.result;
  }
  throw new Error('This is taking too long. Try again with fewer pages.');
}

export async function api<T = any>(path: string, init: RequestInit & { busy?: string | false } = {}): Promise<T> {
  const { busy, ...options } = init;
  // Play tracking runs in the background, so it never blocks the screen.
  const text = busy ?? (options.method && options.method !== 'GET' && !path.endsWith('/play') && !path.endsWith('/heard') ? message(path) : false);
  if (text) { waiting++; announce(text); }
  try {
    // Slow AI requests run in the background and are checked every few seconds.
    const slow = options.method === 'POST' && /^\/api\/(materials|lyrics|quizzes|study)$|\/quiz$/.test(path);
    const r = await fetch(slow ? `${path}?async=1` : path, { credentials: 'include', ...options, headers: typeof options.body === 'string' ? { 'Content-Type': 'application/json' } : undefined }).catch(() => null);
    const d = await r?.json().catch(() => null);
    if (!r?.ok || d === null) throw new Error(d?.message || (r?.status === 413 ? 'That file is too large. Upload a smaller file or fewer pages.' : `The server is not available yet. Please try again later.${r ? ` (error ${r.status})` : ''}`));
    return d.jobId ? await waitFor(d.jobId) : d;
  } finally {
    if (text && --waiting === 0) announce('');
  }
}
export const send = (path: string, body: unknown, method = 'POST') => api(path, { method, body: JSON.stringify(body) });
