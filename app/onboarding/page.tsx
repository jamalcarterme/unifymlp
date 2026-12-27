'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Google } from '@/components/Auth';
const S = [['Bring your notes', 'PDF, DOCX, TXT or photos of your pages.'], ['Hear them as songs', 'Review the lyrics, pick a genre, then generate.'], ['Test what stuck', 'Take a quiz built from the same material.']];
export default function Onboarding() {
  const [i, set] = useState(0);
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-extrabold">{S[i][0]}</h1>
      <p className="text-mute">{S[i][1]}</p>
      {i < 2 ? <button className="btn" onClick={() => set(i + 1)}>Next</button> : <Link className="btn" href="/register">Sign up free</Link>}
      <Google />
      <Link className="ghost" href="/login">Log in</Link>
    </main>
  );
}
