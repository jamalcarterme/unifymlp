'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { api, EP } from '@/lib/api';
const NAV = ['dashboard', 'discover', 'generate', 'my-music', 'courses', 'materials', 'quizzes', 'playlists', 'progress', 'subscription', 'settings'];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(); const router = useRouter(); const [ok, set] = useState(false);
  // Guard is skipped until EP.me is filled, so you can preview the screens. The backend must still protect data.
  useEffect(() => { if (!EP.me) return set(true); api(EP.me).then(() => set(true)).catch(() => router.replace('/login')); }, [router]);
  if (!ok) return <p className="p-8 text-mute">Loading</p>;
  return (
    <div className="flex h-dvh flex-col gap-2 md:flex-row md:p-2">
      <nav className="order-2 flex shrink-0 gap-1 overflow-x-auto rounded-lg bg-panel p-2 md:order-1 md:w-60 md:flex-col">
        <img src="/mark.png" alt="UNIFY MLP" className="hidden w-16 rounded-lg bg-white p-1 md:block" />
        {NAV.map(n => <Link key={n} href={'/' + n} className={`whitespace-nowrap rounded px-3 py-2 font-semibold capitalize ${path === '/' + n ? 'bg-brand text-white' : 'text-mute hover:text-white'}`}>{n.replace('-', ' ')}</Link>)}
      </nav>
      <main className="order-1 flex-1 overflow-y-auto rounded-lg bg-gradient-to-b from-indigo to-panel to-40% p-5 md:order-2">{children}</main>
    </div>
  );
}
