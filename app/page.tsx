'use client';
import Link from 'next/link';
import { Page, How, Features, Demo, Pricing, Faq } from '@/components/Site';
import { Reveal, Equalizer } from '@/components/Motion';
import { useGet } from '@/components/Data';
import { EP } from '@/lib/api';
export default function Home() {
  const { data: s } = useGet<{ students?: number; universities?: number; songs?: number }>(EP.stats);
  return (<Page>
    <Reveal><header className="mt-4 rounded-xl bg-gradient-to-br from-brand to-indigo px-6 py-20">
      <h1 className="max-w-3xl text-5xl font-black leading-none sm:text-7xl">Turn your study materials into music.</h1>
      <p className="my-6 max-w-lg text-lg">Transform lecture notes and textbooks into educational songs, then quiz yourself on them.</p>
      <div className="flex flex-wrap gap-3"><Link href="/register" className="btn">Start learning</Link><Link href="/how-it-works" className="ghost">Explore how it works</Link></div><Equalizer /></header></Reveal>
    {!!s?.students && <section className="flex flex-wrap gap-10 py-8 text-2xl font-extrabold"><p>{s.students} students</p>{!!s.universities && <p>{s.universities} universities</p>}{!!s.songs && <p>{s.songs} songs made</p>}</section>}
    <How /><Features /><Demo />
    <section className="py-12"><Reveal><h2 className="text-3xl font-extrabold">Revise on the bus, in the hostel or between lectures</h2><p className="mt-3 max-w-2xl text-mute">A song is easy to replay, so hard definitions get more repetitions without another hour at the desk.</p></Reveal></section>
    <Pricing /><Faq />
    <section className="rounded-xl bg-brand p-10 text-center"><h2 className="mb-4 text-3xl font-black">Your next topic could be your next song.</h2><Link href="/register" className="btn">Sign up free</Link></section>
  </Page>);
}
