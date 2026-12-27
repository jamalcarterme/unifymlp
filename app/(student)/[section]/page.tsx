import { notFound } from 'next/navigation';
const S = ['discover', 'my-music', 'courses', 'materials', 'quizzes', 'playlists', 'progress', 'subscription', 'settings'];
export default function Section({ params }: { params: { section: string } }) {
  if (!S.includes(params.section)) notFound();
  return <><h1 className="mb-4 text-3xl font-extrabold capitalize">{params.section.replace('-', ' ')}</h1><p className="card text-mute">This screen is not built yet.</p></>;
}
