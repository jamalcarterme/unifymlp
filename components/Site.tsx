'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, Headphones, ListChecks, ListMusic, Menu, Music, PenLine, Upload, X, type LucideIcon } from 'lucide-react';
import { Reveal } from './Motion';
import { useGet } from './Data';
import { EP } from '@/lib/api';
const L: [string, string][] = [['Features', '/features'], ['How it works', '/how-it-works'], ['Pricing', '/pricing'], ['About', '/about']];
export function Page({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (<>
    <header className="sticky top-0 z-20 bg-white text-indigo shadow"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
      <Link href="/" className="flex items-center gap-2 text-xl font-black"><img src="/mark.png" alt="UNIFY MLP logo" className="h-11" />UNIFY MLP</Link>
      <nav className="hidden gap-6 font-semibold md:flex">{L.map(([t, h]) => <Link key={h} href={h} className="hover:text-brand">{t}</Link>)}</nav>
      <span className="hidden items-center gap-4 md:flex"><Link href="/login" className="font-bold">Log in</Link><Link href="/register" className="btn">Sign up</Link></span>
      <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
      {open && <nav className="flex flex-col gap-4 border-t px-4 py-5 text-lg font-bold md:hidden">{[...L, ['Log in', '/login']].map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}<Link href="/register" className="btn">Sign up</Link></nav>}</header>
    <main className="overflow-x-hidden">{children}</main>
    <footer className="border-t border-white/10 bg-panel"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-4">
      <div><img src="/logo.png" alt="UNIFY MLP" className="w-44 rounded-lg bg-white/95 p-2" /></div>
      {([['Product', L.slice(0, 3)], ['Account', [['Log in', '/login'], ['Sign up', '/register']]], ['Company', [['About', '/about'], ['Terms and conditions', '/terms'], ['Privacy policy', '/privacy']]]] as [string, [string, string][]][]).map(([h, l]) => <div key={h} className="flex flex-col gap-2"><b>{h}</b>{l.map(([t, u]) => <Link key={u} href={u} className="text-mute hover:text-white">{t}</Link>)}</div>)}
    </div><p className="pb-6 text-center text-sm text-mute">© {new Date().getFullYear()} UNIFY MLP</p></footer>
  </>);
}
const Sec = ({ title, sub, tone = 'light', children }: { title: string; sub?: string; tone?: 'light' | 'soft' | 'dark'; children: React.ReactNode }) => (
  <section className={`py-20 ${tone === 'dark' ? 'dark-hero text-white' : tone === 'soft' ? 'bg-[#F3F1FD] text-indigo' : 'bg-white text-indigo'}`}><div className="wrap"><Reveal className="mx-auto mb-12 max-w-2xl text-center"><h2 className="text-3xl font-black leading-tight md:text-5xl">{title}</h2>{sub && <p className="mt-4 opacity-70">{sub}</p>}</Reveal>{children}</div></section>);
const Icon = ({ I }: { I: LucideIcon }) => <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-indigo text-gold"><I /></span>;
const Cards = ({ items, cols = 'lg:grid-cols-3' }: { items: [LucideIcon, string, string][]; cols?: string }) => <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>{items.map(([I, t, d], i) => <Reveal key={t} delay={(i % 3) * 0.1}><div className="tile"><Icon I={I} /><h3 className="mb-2 text-xl font-extrabold">{t}</h3><p className="opacity-70">{d}</p></div></Reveal>)}</div>;
export const PageHero = ({ title, sub }: { title: string; sub: string }) => <header className="dark-hero py-20 text-center"><Reveal className="wrap"><h1 className="text-4xl font-black md:text-6xl">{title}</h1><p className="mx-auto mt-4 max-w-xl text-mute">{sub}</p></Reveal></header>;
export const How = () => <Sec title="From lecture notes to a song in three steps" tone="soft"><Cards items={[[Upload, '1. Upload', 'Add a PDF, DOCX, TXT file or photos of your notes.'], [PenLine, '2. Shape', 'Check the lyrics, edit them and choose a genre.'], [Headphones, '3. Listen and test', 'Replay the song, then take a quiz on the same topic.']]} /></Sec>;
export const Features = () => <Sec title="Built for the way you study" sub="Your notes, songs, quizzes and progress in one place."><Cards items={[[Music, 'Songs from your notes', 'Lyrics come from the material you upload.'], [PenLine, 'Editable lyrics', 'Fix a term or a line before the music is made.'], [BookOpen, 'Organised by course', 'Keep everything under each course code.'], [ListChecks, 'Quizzes', 'Multiple choice, true or false and short answers.'], [BarChart3, 'Progress', 'See scores and the topics to revisit.'], [ListMusic, 'Playlists', 'Group songs for a revision session.']]} /></Sec>;
export const Demo = () => <Sec title="A dry definition becomes a chorus" tone="dark" sub="An example of how one line of notes can be turned into lyrics."><Reveal className="mx-auto grid max-w-4xl items-center gap-4 md:grid-cols-[1fr_auto_1fr]"><div className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10"><p className="text-mute">Your note</p><p className="mt-2 text-xl">Mitochondria produce ATP through cellular respiration.</p></div><ArrowRight className="mx-auto rotate-90 text-gold md:rotate-0" /><div className="rounded-2xl bg-gold p-7 text-indigo"><p className="font-semibold">Example lyric</p><p className="mt-2 text-2xl font-black">Mitochondria, powering the cell, making ATP so it all runs well.</p></div></Reveal></Sec>;
export function Pricing() {
  const { data } = useGet<{ plans: any[] }>(EP.plans);
  const plans = data?.plans ?? [];
  return <Sec title="Start with a free song" sub="Pay only when you want to make more." tone="soft"><div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2"><div className="tile !border-2 !border-gold"><h3 className="text-xl font-bold">First song</h3><p className="my-2 text-5xl font-black">Free</p><p className="mb-5 opacity-70">One generation for every new student.</p><Link href="/register" className="btn w-full">Start free</Link></div>
    {plans.map(p => <div key={p.id} className="tile"><h3 className="text-xl font-bold">{p.name}</h3><p className="my-2 text-5xl font-black">₦{Number(p.price).toLocaleString()}</p><p className="mb-5 opacity-70">{p.credits} song credits</p><Link href="/subscription" className="btn w-full">Choose {p.name}</Link></div>)}
    {!plans.length && <div className="tile"><h3 className="text-xl font-bold">Credits and subscriptions</h3><p className="my-3 opacity-70">Paid plans will be listed here when they open.</p></div>}</div></Sec>;
}
export const Faq = () => <Sec title="Questions students ask"><div className="mx-auto max-w-3xl space-y-3">{[['What can I upload?', 'PDF, DOCX, TXT, JPG and PNG, including several images at once.'], ['Can I change the lyrics?', 'Yes. You review and edit them before generating.'], ['Does a song replace studying?', 'No. It is a revision aid. Check facts against your course material.'], ['How do I pay?', 'Payments are processed through Paystack.']].map(([q, a]) => <details key={q} className="rounded-2xl border border-indigo/10 bg-white p-5 shadow"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 opacity-70">{a}</p></details>)}</div></Sec>;
