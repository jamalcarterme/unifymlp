'use client';
import Link from 'next/link';
import { Reveal } from './Motion';
import { useGet } from './Data';
import { EP } from '@/lib/api';
const L: [string, string][] = [['Features', '/features'], ['How it works', '/how-it-works'], ['Pricing', '/pricing'], ['About', '/about']];
export function Page({ children }: { children: React.ReactNode }) {
  return (<>
    <nav className="sticky top-0 z-10 bg-black/90"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
      <Link href="/" className="flex items-center gap-2 text-xl font-black"><img src="/mark.png" alt="" className="h-10 rounded-lg bg-white p-1" />UNIFY MLP</Link>
      <span className="order-3 flex w-full gap-5 overflow-x-auto font-semibold text-mute md:order-none md:w-auto">{L.map(([t, h]) => <Link key={h} href={h} className="whitespace-nowrap hover:text-white">{t}</Link>)}</span>
      <span className="flex items-center gap-4"><Link href="/login" className="font-bold">Log in</Link><Link href="/register" className="btn">Sign up</Link></span></div></nav>
    <main className="mx-auto max-w-6xl px-5">{children}</main>
    <footer className="mt-16 border-t border-white/10 bg-panel"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-4">
      <div><img src="/logo.png" alt="UNIFY MLP" className="w-44 rounded-lg bg-white p-2" /></div>
      {([['Product', L.slice(0, 3)], ['Account', [['Log in', '/login'], ['Sign up', '/register']]], ['Company', [['About', '/about'], ['Terms and conditions', '/terms'], ['Privacy policy', '/privacy']]]] as [string, [string, string][]][]).map(([h, l]) => <div key={h} className="flex flex-col gap-2"><b>{h}</b>{l.map(([t, u]) => <Link key={u} href={u} className="text-mute hover:text-white">{t}</Link>)}</div>)}
    </div><p className="pb-6 text-center text-sm text-mute">© {new Date().getFullYear()} UNIFY MLP</p></footer>
  </>);
}
const Sec = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="py-12"><Reveal><h2 className="mb-6 text-3xl font-extrabold">{title}</h2>{children}</Reveal></section>;
const Cards = ({ items }: { items: string[][] }) => <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([t, d]) => <div key={t} className="card"><h3 className="mb-1 text-lg font-bold">{t}</h3><p className="text-mute">{d}</p></div>)}</div>;
export const How = () => <Sec title="How it works"><ol className="grid gap-4 md:grid-cols-3">{[['Upload your material', 'Add a PDF, DOCX, TXT file or photos of your notes.'], ['Shape the song', 'Check the lyrics, edit them and choose a genre.'], ['Listen and test yourself', 'Play it anywhere, then take a quiz on the same topic.']].map(([t, d], i) => <li key={t} className="card"><b className="text-4xl text-gold">{i + 1}</b><h3 className="text-lg font-bold">{t}</h3><p className="text-mute">{d}</p></li>)}</ol></Sec>;
export const Features = () => <Sec title="Built for the way you study"><Cards items={[['Songs from your notes', 'Lyrics come from the material you upload.'], ['Editable lyrics', 'Fix a term or a line before the music is made.'], ['Courses', 'Keep materials, songs and quizzes under each course code.'], ['Quizzes', 'Multiple choice, true or false and short answers, with explanations.'], ['Progress', 'See scores and the topics that need another listen.'], ['Playlists', 'Line up songs for a revision session.']]} /></Sec>;
export const Demo = () => <Sec title="From a line of notes to a chorus"><div className="grid gap-4 md:grid-cols-2"><div className="card"><b>Your note</b><p className="text-mute">Mitochondria produce ATP through cellular respiration.</p></div><div className="rounded-lg bg-brand p-5"><b>Example lyric</b><p className="text-xl font-bold">Mitochondria, powering the cell,<br />making ATP so it all runs well.</p></div></div></Sec>;
export function Pricing() {
  const { data } = useGet<{ plans: any[] }>(EP.plans);
  return <Sec title="Pricing"><div className="grid gap-4 md:grid-cols-3"><div className="card border border-gold"><h3 className="text-xl font-bold">First song</h3><p className="my-2 text-3xl font-black">Free</p><p className="text-mute">One generation for every new student.</p><Link href="/register" className="btn mt-4">Start free</Link></div>
    {data?.plans?.map(p => <div key={p.id} className="card"><h3 className="text-xl font-bold">{p.name}</h3><p className="my-2 text-3xl font-black">₦{Number(p.price).toLocaleString()}</p><p className="text-mute">{p.credits} song credits</p><Link href="/subscription" className="ghost mt-4">Choose {p.name}</Link></div>)}
    {!data?.plans?.length && <div className="card md:col-span-2"><h3 className="text-xl font-bold">Credits and subscriptions</h3><p className="text-mute">Paid plans will be listed here when they open.</p></div>}</div></Sec>;
}
export const Faq = () => <Sec title="Questions students ask">{[['What can I upload?', 'PDF, DOCX, TXT, JPG and PNG, including several images at once.'], ['Can I change the lyrics?', 'Yes. You review and edit them before generating.'], ['Does a song replace studying?', 'No. It is a revision aid. Check facts against your course material.'], ['How do I pay?', 'Payments are processed through Paystack.']].map(([q, a]) => <details key={q} className="border-b border-white/10 py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="text-mute">{a}</p></details>)}</Sec>;
