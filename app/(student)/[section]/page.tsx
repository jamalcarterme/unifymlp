'use client';
import { useEffect, useState } from 'react';
import { useGet, State, Table } from '@/components/Data';
import Songs from '@/components/Songs';
import { api, send, EP } from '@/lib/api';
const S: Record<string, string> = { discover: '/api/songs/discover', 'my-music': '/api/songs', courses: '/api/courses', materials: '/api/materials', progress: '/api/progress', subscription: '/api/billing/history', settings: '/api/users/profile' };
const FORMS: Record<string, string[]> = { courses: ['title', 'code'], settings: ['name', 'university'] };
export default function Section({ params }: { params: { section: string } }) {
  const k = params.section; const path = S[k] ?? '/api/unknown';
  const [busy, setBusy] = useState(false); const [q, setQ] = useState(''); const [msg, setMsg] = useState('');
  const { data, error, load } = useGet(q ? `${path}?q=${encodeURIComponent(q)}` : path);
  const plans = useGet(EP.plans);
  const hide = useGet(EP.dashboard).data?.hidePlans;
  // Confirm a Paystack payment once, after the redirect back.
  useEffect(() => {
    const ref = k === 'subscription' && new URLSearchParams(location.search).get('reference');
    if (!ref) return;
    setMsg('Verifying payment');
    api(`${EP.verify}?reference=${encodeURIComponent(ref)}`, { busy: 'Confirming your payment' }).then(r => { setMsg(r.message); load(); }).catch(e => setMsg(e.message));
  }, [k, load]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget;
    try { await send(path, Object.fromEntries(Array.from(new FormData(f).entries())), k === 'settings' ? 'PATCH' : 'POST'); setMsg('Saved'); f.reset(); load(); } catch (x: any) { setMsg(x.message); }
  }
  return (<div className="space-y-4 pb-24"><h1 className="text-3xl font-extrabold capitalize">{k.replace('-', ' ')}</h1>
    {['discover', 'my-music'].includes(k) && <input className="field" placeholder="Search songs" onChange={e => setQ(e.target.value)} />}
    {FORMS[k] && <form onSubmit={save} className="flex flex-wrap gap-2">{FORMS[k].map(n => <input key={n} name={n} placeholder={n} required className="field capitalize sm:!w-52" />)}<button className="btn w-full sm:w-auto">{k === 'settings' ? 'Save changes' : 'Add'}</button></form>}
    {k === 'subscription' && hide === false && <div className="grid gap-3 md:grid-cols-2">{Array.from(new Set<string>(plans.data?.plans?.map((p: any) => p.name))).map(g => <section key={g} className="card space-y-2"><h2 className="text-xl font-bold">{g}</h2>{plans.data.plans.filter((p: any) => p.name === g).map((p: any) => <button key={p.id} className="btn w-full" disabled={busy} onClick={() => { setBusy(true); send(EP.checkout, { planId: p.id }).then(r => { location.href = r.authorizationUrl; }).catch(e => { setMsg(e.message); setBusy(false); }); }}>₦{Number(p.price).toLocaleString()}: {p.songs} songs, up to {p.minutes} min</button>)}</section>)}</div>}
    {msg && <p role="status">{msg}</p>}<State data={data} error={error} />{data && (['discover', 'my-music'].includes(k) ? <Songs rows={data.items ?? []} reload={load} /> : <Table rows={data.items ?? []} />)}</div>);
}
