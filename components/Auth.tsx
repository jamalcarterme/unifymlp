'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Reveal } from './Motion';
import { api, BASE, EP } from '@/lib/api';

export function Google() {
  return <button type="button" className="ghost w-full" disabled={!EP.google} onClick={() => (location.href = BASE + EP.google)}>Continue with Google</button>;
}
export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter(); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const reg = mode === 'register';
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      await api(EP[mode], { method: 'POST', body: JSON.stringify(Object.fromEntries(Array.from(new FormData(e.currentTarget).entries()))) });
      router.push(reg ? '/onboarding' : '/dashboard');
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo to-black px-5 py-10">
      <Reveal><form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
        <img src="/logo.png" alt="UNIFY MLP" className="mx-auto w-64 rounded-xl bg-white p-3" />
        <h1 className="text-center text-4xl font-extrabold">{reg ? 'Sign up to start learning' : 'Log in to UNIFY'}</h1>
        <Google />
        <hr className="border-neutral-700" />
        {reg && <input className="field" name="name" placeholder="Full name" required />}
        <input className="field" name="email" type="email" placeholder="Email address" required />
        <input className="field" name="password" type="password" placeholder="Password" minLength={8} required />
        {err && <p role="alert" className="text-red-400">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Please wait' : reg ? 'Sign up' : 'Log in'}</button>
        <p className="text-center text-mute">{reg ? 'Have an account? ' : 'New here? '}
          <Link className="text-white underline" href={reg ? '/login' : '/register'}>{reg ? 'Log in' : 'Sign up'}</Link></p>
      </form></Reveal>
    </main>
  );
}
