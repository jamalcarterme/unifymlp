'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Reveal, Equalizer } from '@/components/Motion';
import { api, EP } from '@/lib/api';
const F = [['Upload', 'Add lecture notes, textbook pages or photos.'], ['Generate', 'Edit the lyrics, choose a genre, get your song.'], ['Quiz', 'Find weak topics and replay the songs for them.']];
const Q = [['Is the first song free?', 'Every new student gets one free generation.'], ['What can I upload?', 'PDF, DOCX, TXT, JPG and PNG.']];
export default function Home() {
  const [stats, set] = useState<{ students?: number; universities?: number }>({});
  useEffect(() => { if (EP.stats) api(EP.stats).then(set).catch(() => {}); }, []);
  return (
    <div className="mx-auto max-w-5xl px-5">
      <nav className="flex items-center justify-between py-5"><span className="flex items-center gap-2 text-xl font-black"><img src="/mark.png" alt="" className="h-11 rounded-lg bg-white p-1" />UNIFY MLP</span><span className="flex items-center gap-5"><Link href="/login" className="text-mute">Log in</Link><Link href="/register" className="btn">Sign up</Link></span></nav>
      <Reveal><header className="rounded-lg bg-gradient-to-br from-brand to-indigo px-6 py-20">
        <h1 className="max-w-2xl text-5xl font-black leading-none sm:text-7xl">Turn your study materials into music.</h1>
        <p className="my-6 max-w-lg text-lg">Transform lecture notes and textbooks into educational songs, then quiz yourself on them.</p>
        <div className="flex flex-wrap gap-3"><Link href="/onboarding" className="btn">Start learning</Link><a href="#how" className="ghost">Explore how it works</a></div>
      <Equalizer /></header></Reveal>
      {!!stats.students && <section className="flex gap-12 py-10 text-3xl font-extrabold"><p>{stats.students} students</p>{!!stats.universities && <p>{stats.universities} universities</p>}</section>}
      <section id="how" className="py-12"><h2 className="mb-5 text-2xl font-extrabold">How it works</h2><div className="grid gap-4 sm:grid-cols-3">{F.map(([t, d], i) => <Reveal key={t} delay={i * 0.15}><div className="card h-full"><h3 className="text-lg font-bold">{t}</h3><p className="text-mute">{d}</p></div></Reveal>)}</div></section>
      <Reveal><section className="pb-12"><h2 className="mb-4 text-2xl font-extrabold">Questions</h2>{Q.map(([q, a]) => <details key={q} className="border-b border-neutral-800 py-4"><summary className="font-bold">{q}</summary><p className="text-mute">{a}</p></details>)}</section></Reveal>
      <footer className="py-8"><img src="/logo.png" alt="UNIFY MLP. Where Learning Meets Music." className="w-56 rounded-lg bg-white p-3" /></footer>
    </div>
  );
}
