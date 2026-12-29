'use client';
import Link from 'next/link';
import { Activity, Building2, CreditCard, FileText, LayoutDashboard, ListChecks, Music, Receipt, Settings, Users, Wallet } from 'lucide-react';
import Player from '@/components/Player';
import Shell, { type Item } from '@/components/Shell';
import { useState } from 'react';
import { useGet, State, Table } from '@/components/Data';
import { send, EP } from '@/lib/api';
const NAV: Item[] = [['/admin/overview', 'Overview', LayoutDashboard], ['/admin/users', 'Users', Users], ['/admin/universities', 'Universities', Building2], ['/admin/subscriptions', 'Subscriptions', CreditCard], ['/admin/songs', 'Songs', Music], ['/admin/materials', 'Materials', FileText], ['/admin/quizzes', 'Quizzes', ListChecks], ['/admin/transactions', 'Transactions', Receipt], ['/admin/revenue', 'Revenue', Wallet], ['/admin/online', 'Online', Activity], ['/admin/settings', 'Settings', Settings]];
function Plans({ initial }: { initial: any[] }) {
  const [plans, set] = useState(initial); const [msg, setMsg] = useState('');
  const edit = (i: number, k: string, v: string) => set(plans.map((p, n) => (n === i ? { ...p, [k]: k === 'name' ? v : Number(v) } : p)));
  return <form className="max-w-3xl space-y-3" onSubmit={e => { e.preventDefault(); send(`${EP.admin}/settings`, { plans: JSON.stringify(plans) }, 'PATCH').then(() => setMsg('Saved')).catch(x => setMsg(x.message)); }}>
    {plans.map((p, i) => <fieldset key={p.id} className="card grid grid-cols-2 gap-3 md:grid-cols-4">{([['name', 'Plan name'], ['price', 'Price (₦)'], ['songs', 'Songs'], ['minutes', 'Minutes per song']] as const).map(([k, t]) => <label key={k} className="min-w-0 text-sm text-mute">{t}<input className="field mt-1" required type={k === 'name' ? 'text' : 'number'} min={1} max={k === 'minutes' ? 3 : undefined} value={p[k] ?? ''} onChange={e => edit(i, k, e.target.value)} /></label>)}</fieldset>)}
    <button className="btn w-full sm:w-auto">Save changes</button><p role="status">{msg}</p></form>;
}
function Panel({ tab }: { tab: string }) {
  const { data, error, load } = useGet(`${EP.admin}/${tab}`); const [msg, setMsg] = useState('');
  if (!data) return <State data={data} error={error} />;
  if (tab === 'settings') return <Plans initial={JSON.parse(data.settings?.plans || '[]')} />;
  return (<div className="space-y-4">{data.totals && <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{Object.entries(data.totals).map(([k, v]) => <div key={k} className="card min-w-0"><p className="capitalize text-mute">{k}</p><b className="block break-words text-xl sm:text-3xl">{Number(v).toLocaleString()}</b></div>)}</div>}{tab === 'users' && <form className="card flex flex-wrap gap-2" onSubmit={e => { e.preventDefault(); const f = e.currentTarget; send(`${EP.admin}/free-song`, Object.fromEntries(Array.from(new FormData(f).entries()))).then(r => { setMsg(r.message); f.reset(); load(); }).catch(x => setMsg(x.message)); }}><input name="email" type="email" required aria-label="Student email" placeholder="Student email" className="field sm:!w-72" /><button className="btn w-full sm:w-auto">Give one free song</button><p role="status" className="w-full">{msg}</p></form>}<Table rows={data.items ?? []} onPlay /></div>);
}
export default function Admin({ params }: { params: { tab?: string[] } }) {
  const tab = params.tab?.[0] ?? 'overview'; const me = useGet(EP.me);
  if (me.error || (me.data && me.data.user?.role !== 'admin')) return <div className="p-8"><p className="mb-4">This area is for administrators only.</p><Link href="/login" className="btn">Go to login</Link></div>;
  if (!me.data) return <p className="p-8 text-mute">Loading your account</p>;
  return (<Shell items={NAV} name={me.data.user?.name} label="UNIFY admin"><h1 className="mb-6 text-2xl font-extrabold capitalize">{tab}</h1><Player /><Panel key={tab} tab={tab} /></Shell>);
}
