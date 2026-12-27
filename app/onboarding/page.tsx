'use client';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { Google } from '@/components/Auth';
const S = [['Bring your notes', 'PDF, DOCX, TXT or photos of your pages.'], ['Hear them as songs', 'Review the lyrics, pick a genre, then generate.'], ['Test what stuck', 'Take a quiz built from the same material.']];
export default function Onboarding() {
  const [i, set] = useState(0);
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6 text-center">
      <img src="/logo.png" alt="UNIFY MLP" className="mx-auto w-64 rounded-xl bg-white p-3" />
      <MotionConfig reducedMotion="user"><AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="space-y-3">
          <h1 className="text-4xl font-extrabold">{S[i][0]}</h1>
          <p className="text-mute">{S[i][1]}</p>
        </motion.div>
      </AnimatePresence></MotionConfig>
      {i < 2 ? <button className="btn" onClick={() => set(i + 1)}>Next</button> : <Link className="btn" href="/register">Sign up free</Link>}
      <Google />
      <Link className="ghost" href="/login">Log in</Link>
    </main>
  );
}
