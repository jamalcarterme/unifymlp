'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useGet, State, Table } from '@/components/Data';
import { send, EP } from '@/lib/api';
const TABS = ['overview', 'users', 'universities', 'subscriptions', 'songs', 'materials', 'quizzes', 'transactions', 'revenue', 'online', 'settings'];
function Panel({ tab }: { tab: string }) {
  const { data, error } = useGet(`${EP.admin}/${tab}`); const [msg, setMsg] = useState('');
  if (!data) return <State data={data} error={error} />;
  if (tab === 'settings') return <form className="max-w-md space-y-3" onSubmit={e => { e.preventDefault(); send(`${EP.admin}/settings`, Object.fromEntries(Array.from(new FormData(e.currentTarget).entries())), 'PATCH').then(() => setMsg('Saved')).catch(x => setMsg(x.message)); }}>{Object.entries(data.settings ?? {}).map(([k, v]) => <label key={k} className="block capitalize">{k}<input name={k} defaultValue={String(v)} className="field" /></label>)}<button className="btn">Save changes</button><p role="status">{msg}</p></form>;
  return (<div className="space-y-4">{data.totals && <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{Object.entries(data.totals).map(([k, v]) => <div key={k} className="card"><p className="capitalize text-mute">{k}</p><b className="text-3xl">{String(v)}</b></div>)}</div>}<Table rows={data.items ?? []} onPlay /></div>);
}
export default function Admin({ params }: { params: { tab?: string[] } }) {
  const tab = params.tab?.[0] ?? 'overview'; const me = useGet(EP.me);
  if (me.error || (me.data && me.data.user?.role !== 'admin')) return <p className="p-8">Admin access only. <Link href="/login" className="underline">Log in</Link></p>;
  if (!me.data) return <p className="p-8 text-mute">Loading</p>;
  return (<div className="min-h-screen md:flex"><nav className="flex gap-1 overflow-x-auto bg-panel p-3 md:w-56 md:flex-col"><b className="whitespace-nowrap px-3 py-2">UNIFY admin</b>{TABS.map(t => <Link key={t} href={`/admin/${t}`} className={`rounded px-3 py-2 capitalize ${t === tab ? 'bg-brand' : 'text-mute'}`}>{t}</Link>)}</nav>
    <main className="flex-1 p-5"><h1 className="mb-4 text-3xl font-extrabold capitalize">{tab}</h1><Panel key={tab} tab={tab} /></main></div>);
}
