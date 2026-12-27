'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const LINES = ['Mitochondria, powering the cell,', 'turning glucose, doing it well,', 'ATP, the energy we spend,', 'respiration, start to end.'].map(l => l.split(' '));
const TOTAL = LINES.flat().length;

export default function Hero() {
  const [n, setN] = useState(TOTAL);
  const [on, setOn] = useState(false);
  useEffect(() => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(0); setOn(true); } }, []);
  useEffect(() => {
    if (!on) return;
    if (n >= TOTAL) { setOn(false); return; }
    const t = setTimeout(() => setN(n + 1), 420); return () => clearTimeout(t);
  }, [on, n]);
  let i = 0;
  return (<header className="hero"><div className="wrap grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
    <div>
      <h1 className="display text-[clamp(3rem,9vw,5.75rem)] leading-[.95]">Turn your study materials into music.</h1>
      <p className="my-7 max-w-md text-lg text-white/80">Upload your lecture notes, get a song you can replay, then quiz yourself on it. Your first song is free.</p>
      <div className="flex flex-wrap gap-3"><Link href="/register" className="btn">Make your free song</Link><Link href="/how-it-works" className="ghost !border-white/40">See how it works</Link></div>
    </div>
    <div className="relative">
      <div className="paper mr-6 -rotate-2 rounded-t-xl pb-16 pl-14 pr-5 pt-5 text-indigo">
        <p className="hand text-[1.7rem]">BIO 101: Mitochondria produce ATP through cellular respiration.</p>
      </div>
      <div className="relative -mt-10 ml-6 rotate-1 rounded-2xl bg-[#0b0626] p-6 shadow-2xl shadow-black/50">
        <div className="space-y-1.5 text-xl font-extrabold leading-snug sm:text-2xl">{LINES.map((words, l) => <p key={l}>{words.map(w => { const lit = i++ < n; return <span key={w} className={lit ? 'text-gold' : 'text-white/30'}>{w} </span>; })}</p>)}</div>
        <div className="mt-6 flex items-center gap-4">
          <button aria-label={on ? 'Pause lyrics' : 'Play lyrics'} onClick={() => { if (!on && n >= TOTAL) setN(0); setOn(!on); }} className="rounded-full bg-gold p-3 text-indigo">{on ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
          <div aria-hidden className="flex h-9 flex-1 items-end gap-[3px]">{Array.from({ length: 32 }, (_, k) => <span key={k} className={`flex-1 rounded-sm ${k / 32 < n / TOTAL ? 'bg-gold' : 'bg-white/20'}`} style={{ height: `${30 + ((k * 37) % 70)}%` }} />)}</div>
        </div>
        <p className="mt-3 text-sm text-white/60">Example lyrics, shown without audio</p>
      </div>
    </div>
  </div></header>);
}
