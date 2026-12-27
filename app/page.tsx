'use client';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Page, How, Features, Demo, Pricing, Faq } from '@/components/Site';
import { Reveal } from '@/components/Motion';
import Preview from '@/components/Preview';
import { useGet } from '@/components/Data';
import { EP } from '@/lib/api';
export default function Home() {
  const { data: s } = useGet<{ students?: number }>(EP.stats);
  return (<Page>
    <header className="dark-hero"><div className="wrap grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
      <Reveal><h1 className="text-5xl font-black leading-[1.02] lg:text-6xl">Turn your study materials into music.</h1>
        <p className="my-6 max-w-lg text-lg text-mute">Transform lecture notes and textbooks into educational songs, then quiz yourself on them.</p>
        <div className="flex flex-wrap gap-3"><Link href="/register" className="btn">Start learning</Link><Link href="/how-it-works" className="ghost">Explore how it works</Link></div>
        <ul className="mt-8 flex flex-wrap gap-5 text-sm text-mute">{['First song free', 'Edit your lyrics', 'Quizzes included'].map(t => <li key={t} className="flex gap-1"><Check className="h-4 w-4 text-gold" />{t}</li>)}</ul></Reveal>
      <Reveal delay={0.2}><Preview /></Reveal></div></header>
    {!!s?.students && <p className="bg-gold py-5 text-center text-2xl font-black text-indigo">{s.students} students learning</p>}
    <How /><Features /><Demo /><Pricing /><Faq />
    <section className="bg-white px-5 pb-20"><Reveal className="dark-hero mx-auto max-w-5xl rounded-3xl p-10 text-center md:p-16"><h2 className="text-3xl font-black md:text-5xl">Your next topic could be your next song.</h2><Link href="/register" className="btn mt-8">Sign up free</Link></Reveal></section>
  </Page>);
}
