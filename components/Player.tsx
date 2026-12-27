'use client';
import { useEffect, useState } from 'react';
export default function Player() {
  const [s, set] = useState<any>();
  useEffect(() => { const h = (e: any) => set(e.detail); addEventListener('play', h); return () => removeEventListener('play', h); }, []);
  if (!s) return null;
  return <div className="order-2 flex flex-wrap items-center gap-3 bg-indigo p-2 md:fixed md:bottom-2 md:left-64 md:right-2 md:rounded-lg"><b>{s.title}</b><span className="text-mute">{s.course}</span><audio key={s.audioUrl} src={s.audioUrl} controls autoPlay className="min-w-0 flex-1" />{s.lyrics && <details><summary>Lyrics</summary><p className="max-h-40 overflow-auto whitespace-pre-line">{s.lyrics}</p></details>}<a href={s.audioUrl} download className="font-bold text-gold">Download</a></div>;
}
