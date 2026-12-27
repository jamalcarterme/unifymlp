import Link from 'next/link';
const R = ['Recently played', 'Recommended for you', 'Recent materials'];
export default function Dashboard() {
  return (<>
    <h1 className="mb-6 text-3xl font-extrabold">Welcome back</h1>
    {R.map(r => <section key={r} className="mb-6"><h2 className="mb-2 text-xl font-bold">{r}</h2><div className="card text-mute">Nothing here yet. <Link href="/generate" className="text-white underline">Make a song</Link></div></section>)}
  </>);
}
