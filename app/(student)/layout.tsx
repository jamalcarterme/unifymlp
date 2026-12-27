'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Player from '@/components/Player';
import { api, send, EP } from '@/lib/api';
const NAV = ['dashboard', 'discover', 'generate', 'my-music', 'courses', 'materials', 'quizzes', 'playlists', 'progress', 'subscription', 'settings'];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(); const router = useRouter(); const [ok, set] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
    useEffect(() => { api(EP.me).then(() => set(true)).catch(() => router.replace('/login')); }, [router]);
  if (!ok) return <p className="p-8 text-mute">Loading</p>;
  return (
    <div className="flex h-dvh flex-col gap-2 md:flex-row md:p-2">
      <header className="flex items-center justify-between bg-white px-3 py-2 font-black text-indigo md:hidden"><span className="flex items-center gap-2"><img src="/mark.png" alt="" className="h-9" />UNIFY MLP</span><button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>
      <nav className={`${open ? 'flex' : 'hidden'} shrink-0 flex-col gap-1 overflow-y-auto rounded-lg bg-panel p-2 md:flex md:w-60`}>
        <img src="/mark.png" alt="UNIFY MLP" className="hidden w-16 rounded-lg bg-white p-1 md:block" />
        {NAV.map(n => <Link key={n} href={'/' + n} className={`whitespace-nowrap rounded px-3 py-2 font-semibold capitalize ${path === '/' + n ? 'bg-brand text-white' : 'text-mute hover:text-white'}`}>{n.replace('-', ' ')}</Link>)}
        <button className="px-3 py-2 text-left font-semibold text-mute" onClick={() => send(EP.logout, {}).finally(() => router.replace('/login'))}>Log out</button>
      </nav>
      <Player />
      <main className="min-h-0 flex-1 overflow-y-auto rounded-lg bg-gradient-to-b from-indigo to-panel to-40% p-5">{children}</main>
    </div>
  );
}
