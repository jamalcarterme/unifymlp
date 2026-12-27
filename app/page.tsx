'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, EP } from '@/lib/api';
const F = [['Upload', 'Add lecture notes, textbook pages or photos.'], ['Generate', 'Edit the lyrics, choose a genre, get your song.'], ['Quiz', 'Find weak topics and replay the songs for them.']];
const Q = [['Is the first song free?', 'Every new student gets one free generation.'], ['What can I upload?', 'PDF, DOCX, TXT, JPG and PNG.']];
export default function Home() {
  const [stats, set] = useState<{ students?: number; universities?: number }>({});
  useEffect(() => { if (EP.stats) api(EP.stats).then(set).catch(() => {}); }, []);
  return (
    <div className="mx-auto max-w-5xl px-5">
      <nav className="flex items-center justify-between py-5"><b className="text-xl">UNIFY MLP</b><span className="flex items-center gap-5"><Link href="/login" className="text-mute">Log in</Link><Link href="/register" className="btn">Sign up</Link></span></nav>
      <header className="rounded-lg bg-gradient-to-br from-brand via-indigo to-panel px-6 py-20">
        <h1 className="max-w-2xl text-5xl font-black leading-none sm:text-7xl">Turn your study materials into music.</h1>
        <p className="my-6 max-w-lg text-lg">Transform lecture notes and textbooks into educational songs, then quiz yourself on them.</p>
        <div className="flex flex-wrap gap-3"><Link href="/onboarding" className="btn bg-white text-black">Start learning</Link><a href="#how" className="ghost">Explore how it works</a></div>
      </header>
      {!!stats.students && <section className="flex gap-12 py-10 text-3xl font-extrabold"><p>{stats.students} students</p>{!!stats.universities && <p>{stats.universities} universities</p>}</section>}
      <section id="how" className="py-12"><h2 className="mb-5 text-2xl font-extrabold">How it works</h2><div className="grid gap-4 sm:grid-cols-3">{F.map(([t, d]) => <div key={t} className="card"><h3 className="text-lg font-bold">{t}</h3><p className="text-mute">{d}</p></div>)}</div></section>
      <section className="pb-12"><h2 className="mb-4 text-2xl font-extrabold">Questions</h2>{Q.map(([q, a]) => <details key={q} className="border-b border-neutral-800 py-4"><summary className="font-bold">{q}</summary><p className="text-mute">{a}</p></details>)}</section>
      <footer className="py-8 text-mute">UNIFY MLP. Where Learning Meets Music.</footer>
    </div>
  );
}
