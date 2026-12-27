'use client';
import Link from 'next/link';
import { Page, How, Features, Pricing, Faq } from '@/components/Site';
import { Reveal } from '@/components/Motion';
import { Studio } from '@/components/Extras';
import Hero from '@/components/Hero';
import { useGet } from '@/components/Data';
import { EP } from '@/lib/api';
export default function Home() {
  const { data: s } = useGet<{ students?: number }>(EP.stats);
  return (<Page>
    <Hero />
    {!!s?.students && <p className="bg-gold py-5 text-center text-2xl font-black text-indigo">{s.students} students learning</p>}
    <How /><Studio /><Features /><Pricing /><Faq />
    <section className="bg-white px-5 pb-20"><Reveal className="dark-hero mx-auto max-w-5xl rounded-2xl text-indigo p-10 text-center md:p-16"><h2 className="text-3xl font-black md:text-5xl">Your next topic could be your next song.</h2><Link href="/register" className="btn mt-8">Sign up free</Link></Reveal></section>
  </Page>);
}
