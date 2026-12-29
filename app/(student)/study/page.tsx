'use client';
import { useEffect, useRef, useState } from 'react';
import { useGet, State } from '@/components/Data';
import { api, send, EP } from '@/lib/api';

// Shrinks phone photos so a whole chapter fits in one upload.
async function shrink(f: File) {
  if (!f.type.startsWith('image/')) return f;
  try {
    const img = await createImageBitmap(f), k = Math.min(1, 1800 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k;
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>(ok => c.toBlob(ok, 'image/jpeg', 0.8));
    return blob ? new File([blob], f.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : f;
  } catch { return f; }
}

function Upload({ done }: { done: (id: string) => void }) {
  const [files, set] = useState<File[]>([]); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const body = new FormData(e.currentTarget);
    setBusy(true); setErr('');
    try { for (const f of files) body.append('files', await shrink(f)); const s = await api('/api/study', { method: 'POST', body }); set([]); done(s.id); }
    catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  return (<form onSubmit={submit} className="card space-y-3">
    <label className="block font-bold">Snap or upload one chapter
      <input className="field mt-2" type="file" multiple accept="image/*,.pdf,.docx,.txt" onChange={e => { const add = Array.from(e.target.files ?? []); e.target.value = ''; set(v => [...v, ...add].slice(0, 20)); }} /></label>
    {!!files.length && <p className="text-sm">{files.length} page file(s) added, in order. <button type="button" className="font-bold text-red-700" onClick={() => set([])}>Clear</button></p>}
    <input className="field" name="course" placeholder="Course code, e.g. MTH 101" />
    <label className="flex gap-2 text-sm"><input type="checkbox" name="maths" /> This is a maths course</label>
    <button className="btn" disabled={busy || !files.length}>Make my playlist</button>
    {err && <p role="alert" className="text-red-700">{err}</p>}</form>);
}

function Part({ study, p, max, reload }: { study: any; p: any; max: number; reload: () => void }) {
  const base = `/api/study/${study.id}/parts/${p.n}`;
  const audio = useRef<HTMLAudioElement>(null);
  const [lyrics, setL] = useState(''); const [secs, setS] = useState(60); const [genre, setG] = useState('Afrobeats');
  const [quiz, setQ] = useState<any>(); const [res, setR] = useState<any>(); const [err, setErr] = useState(''); const [busy, setB] = useState(false);
  const run = async (f: () => Promise<unknown>) => { setB(true); setErr(''); try { await f(); } catch (x: any) { setErr(x.message); } finally { setB(false); } };
  const ended = () => {
    const a = audio.current!; let heard = 0;
    for (let i = 0; i < a.played.length; i++) heard += a.played.end(i) - a.played.start(i);
    if (heard < a.duration * 0.8) return setErr('Skipped plays do not count. Listen to the whole song.');
    run(async () => { await send(`${base}/heard`, {}); reload(); a.load(); });
  };
  const left = Math.max(p.need - p.plays, 0);
  return (<div className="space-y-3">
    <details><summary className="cursor-pointer font-bold">Written notes{study.maths ? ' and formulas' : ''}</summary><p className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap text-sm">{p.notes}</p></details>
    {!p.song ? <>
      {!lyrics ? <>
        <label className="block text-sm">Song length<select className="field" value={secs} onChange={e => setS(Number(e.target.value))}>{Array.from({ length: max || 2 }, (_, i) => <option key={i} value={(i + 1) * 60}>{i + 1} minute{i ? 's' : ''}{max ? '' : i ? ' (2 credits)' : ' (free song or 1 credit)'}</option>)}</select></label>
        <button className="btn" disabled={busy} onClick={() => run(async () => setL((await send(EP.lyrics, { materialId: p.materialId, duration: secs })).lyrics))}>Write lyrics for this part</button></>
      : <>
        <p className="text-sm text-mute">Check the lyrics{study.maths ? ' and every formula' : ''} before you generate.</p>
        <textarea aria-label="Lyrics" maxLength={3000} className="field h-48" value={lyrics} onChange={e => setL(e.target.value)} />
        <select aria-label="Genre" className="field" value={genre} onChange={e => setG(e.target.value)}>{['Afrobeats', 'Hip hop', 'Pop', 'Gospel', 'R&B'].map(g => <option key={g}>{g}</option>)}</select>
        <button className="btn" disabled={busy} onClick={() => run(async () => { await send(EP.generate, { materialId: p.materialId, lyrics, genre, duration: secs }); reload(); })}>Generate song</button>
        <button className="ghost ml-2" onClick={() => setL('')}>Change length</button></>}
    </> : p.song.status !== 'completed' ? <p role="status">Making your song. This can take a few minutes.</p> : <>
      <audio ref={audio} src={p.song.audioUrl} controls className="w-full" onEnded={ended} />
      <details><summary className="cursor-pointer">Lyrics</summary><p className="whitespace-pre-line text-sm">{p.song.lyrics}</p></details>
      {!p.passed && !quiz && (left ? <p className="font-bold">Play the whole song {left} more time{left > 1 ? 's' : ''} to open the quiz.</p>
        : <button className="btn" disabled={busy} onClick={() => run(async () => { setR(undefined); setQ(await send(`${base}/quiz`, {})); })}>Take the quiz</button>)}
    </>}
    {quiz && !res && <form className="space-y-3" onSubmit={e => { e.preventDefault(); const answers = Object.fromEntries(Array.from(new FormData(e.currentTarget).entries())); run(async () => { setR(await send(`${base}/submit`, { answers })); setQ(undefined); reload(); }); }}>
      {quiz.questions.map((q: any) => <fieldset key={q.id} className="card"><legend className="font-bold">{q.text}</legend>{q.options.map((o: string) => <label key={o} className="block"><input type="radio" name={q.id} value={o} required /> {o}</label>)}</fieldset>)}
      <button className="btn" disabled={busy}>Submit answers</button></form>}
    {res && <div className="card space-y-1"><b className="text-xl">{res.score}%. {res.passed ? 'Passed. The next part is open.' : `You need ${study.pass}%. Listen once more, then try new questions.`}</b>
      {res.results.map((x: any, i: number) => <p key={i} className="text-sm">{x.correct ? '✓' : '✗'} {x.question}{x.answer && !x.correct ? ` Answer: ${x.answer}. ${x.explanation ?? ''}` : ''}</p>)}</div>}
    {err && <p role="alert" className="text-red-700">{err}</p>}
  </div>);
}

function Playlist({ id, gone }: { id: string; gone: () => void }) {
  const { data: s, error, load } = useGet(`/api/study/${id}`); const dash = useGet(EP.dashboard);
  const [pick, setPick] = useState<number>();
  const making = s?.parts.some((p: any) => p.song && p.song.status !== 'completed');
  useEffect(() => { if (!making) return; const t = setInterval(load, 6000); return () => clearInterval(t); }, [making, load]);
  if (!s || !dash.data) return <State data={undefined} error={error || dash.error} />;
  const current = s.parts.findIndex((p: any) => !p.passed);
  const n = pick ?? (current < 0 ? 0 : current);
  return (<section className="space-y-3"><h2 className="text-xl font-bold">{s.title}</h2>
    <p className="text-mute">{s.parts.filter((p: any) => p.passed).length} of {s.parts.length} parts passed. Each part is one song.</p>
    <ol className="space-y-2">{s.parts.map((p: any) => <li key={p.n} className="card">
      <button className="w-full text-left font-bold disabled:opacity-50" disabled={p.locked} aria-expanded={n === p.n} onClick={() => setPick(p.n)}>Part {p.n + 1}: {p.title} {p.passed ? '✓' : p.locked ? '(locked)' : ''}</button>
      {n === p.n && !p.locked && <div className="mt-3"><Part study={s} p={p} max={dash.data.maxMinutes} reload={() => { setPick(p.n); load(); }} /></div>}</li>)}</ol>
    <button className="font-bold text-red-700" onClick={() => { if (confirm('Delete this playlist?')) api(`/api/study/${id}`, { method: 'DELETE' }).then(gone); }}>Delete playlist</button></section>);
}

export default function StudyPage() {
  const list = useGet('/api/study'); const [id, setId] = useState('');
  return (<div className="max-w-xl space-y-4 pb-24"><h1 className="text-3xl font-extrabold">Study playlist</h1>
    <p className="text-mute">Turn a chapter into songs, part by part. Listen 3 times, pass the quiz, move on.</p>
    <Upload done={v => { setId(v); list.load(); }} />
    <State data={list.data} error={list.error} />
    <div className="flex flex-wrap gap-2">{list.data?.items?.map((s: any) => <button key={s.id} aria-pressed={id === s.id} className={`rounded-full border px-4 py-2 font-bold ${id === s.id ? 'bg-brand text-white' : 'bg-white'}`} onClick={() => setId(s.id)}>{[s.course, s.title].filter(Boolean).join(': ')} ({s.passed}/{s.parts})</button>)}</div>
    {id && <Playlist key={id} id={id} gone={() => { setId(''); list.load(); }} />}</div>);
}
