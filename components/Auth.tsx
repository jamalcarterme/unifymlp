'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import Script from 'next/script';
import Preview from './Preview';
import { Reveal } from './Motion';
import { api, send, EP } from '@/lib/api';

export function Google() {
  const router = useRouter(); const box = useRef<HTMLDivElement>(null); const [err, setErr] = useState('');
  const id = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  function init() {
    const g = (window as any).google?.accounts.id;
    if (!g || !id || !box.current) return;
    g.initialize({ client_id: id, callback: ({ credential }: { credential: string }) => send(EP.google, { credential }).then(() => router.push('/dashboard')).catch(e => setErr(e.message)) });
    g.renderButton(box.current, { theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', width: Math.min(box.current.offsetWidth, 400) });
  }
  if (!id) return <p className="ghost w-full text-mute">Google sign-in is not set up yet</p>;
  return <><Script src="https://accounts.google.com/gsi/client" onReady={init} /><div ref={box} className="flex min-h-11 w-full justify-center" />{err && <p role="alert" className="text-red-400">{err}</p>}</>;
}
export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter(); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const reg = mode === 'register';
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr('');
    try {
      const r = await api(EP[mode], { method: 'POST', body: JSON.stringify(Object.fromEntries(Array.from(new FormData(e.currentTarget).entries()))) });
      router.push(r.user?.role === 'admin' ? '/admin' : reg ? '/onboarding' : '/dashboard');
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <aside className="dark-hero hidden flex-col justify-center gap-8 p-12 lg:flex"><h2 className="text-4xl font-black">Your notes, ready to play.</h2><Preview /></aside>
      <div className="bg-gradient-to-b from-indigo to-black px-5 py-10">
      <Reveal><form onSubmit={submit} className="mx-auto max-w-sm space-y-4">
        <img src="/logo.png" alt="UNIFY MLP" className="mx-auto w-64 rounded-xl bg-white p-3" />
        <h1 className="text-center text-4xl font-extrabold">{reg ? 'Sign up to start learning' : 'Log in to UNIFY'}</h1>
        <Google />
        <p className="text-center text-sm text-mute">or use your email</p>
        {reg && <input className="field" name="name" placeholder="Full name" required />}
        <input className="field" name="email" type="email" placeholder="Email address" required />
        <input className="field" name="password" type="password" placeholder="Password" minLength={8} required />
        {err && <p role="alert" className="text-red-400">{err}</p>}
        <button className="btn w-full" disabled={busy}>{busy ? 'Please wait' : reg ? 'Sign up' : 'Log in'}</button>
        {reg && <p className="text-center text-sm text-mute">By signing up you agree to the <Link href="/terms" className="underline">terms</Link> and <Link href="/privacy" className="underline">privacy policy</Link>.</p>}
        <p className="text-center text-mute">{reg ? 'Have an account? ' : 'New here? '}
          <Link className="text-white underline" href={reg ? '/login' : '/register'}>{reg ? 'Log in' : 'Sign up'}</Link></p>
      </form></Reveal>
    </div>
    </main>
  );
}
