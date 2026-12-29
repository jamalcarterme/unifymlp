'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import Loader from './Loader';
export function useGet<T = any>(path: string) {
  const [data, set] = useState<T>(); const [error, setErr] = useState('');
  const load = useCallback(() => { setErr(''); api<T>(path).then(set).catch(e => setErr(e.message)); }, [path]);
  useEffect(load, [load]);
  return { data, error, load };
}
export function State({ error, data }: { error: string; data: unknown }) {
  if (error) return <p role="alert" className="card text-mute">{error}</p>;
  return data ? null : <Loader text="Loading" />;
}
export function Table({ rows, onPlay }: { rows: any[]; onPlay?: boolean }) {
  if (!rows.length) return <p className="card text-mute">Nothing here yet.</p>;
  const cols = Object.keys(rows[0]).filter(k => !['id', '_id', 'audioUrl', 'lyrics', 'shared'].includes(k));
  return (<div className="md:overflow-x-auto md:rounded-lg md:border md:border-neutral-200 md:bg-white"><table className="block w-full text-left text-sm md:table">
    <thead className="hidden md:table-header-group"><tr className="text-mute">{cols.map(c => <th key={c} className="whitespace-nowrap p-3 capitalize">{c}</th>)}<th /></tr></thead>
    <tbody className="block space-y-3 md:table-row-group">{rows.map((r, i) => <tr key={r.id ?? r._id ?? i} className="block rounded-xl border border-neutral-200 bg-white p-3 md:table-row md:rounded-none md:border-0 md:border-t md:p-0">{cols.map(c => <td key={c} className="flex justify-between gap-4 py-1 md:table-cell md:p-3"><span className="shrink-0 capitalize text-mute md:hidden">{c}</span><span className="min-w-0 break-words text-right md:text-left">{String(r[c] ?? '')}</span></td>)}
      <td className="block md:table-cell">{onPlay && r.audioUrl && <button className="pr-3 font-bold text-brand" onClick={() => window.dispatchEvent(new CustomEvent('play', { detail: r }))}>Play</button>}</td></tr>)}</tbody></table></div>);
}
