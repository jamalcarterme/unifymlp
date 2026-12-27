'use client';
import { useEffect, useState } from 'react';
import { api, EP } from '@/lib/api';
export default function Generate() {
  const [job, setJob] = useState<{ id?: string; status?: string; audioUrl?: string }>({});
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  // Assumed response shape: { id, status, audioUrl }. Match to your backend.
  useEffect(() => {
    if (!job.id || job.status === 'completed' || job.status === 'failed') return;
    const t = setTimeout(() => api(EP.job.replace(':id', job.id!)).then(setJob).catch(e => { setErr(e.message); setJob(j => ({ ...j })); }), 4000);
    return () => clearTimeout(t);
  }, [job]);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr('');
    try { setJob(await api(EP.generate, { method: 'POST', body: new FormData(e.currentTarget) })); }
    catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="max-w-lg space-y-4">
      <h1 className="text-3xl font-extrabold">Turn notes into a song</h1>
      <input className="field" type="file" name="files" multiple required accept=".pdf,.docx,.txt,.jpg,.jpeg,.png" />
      <input className="field" name="course" placeholder="Course code, e.g. BIO 201" />
      <select className="field" name="genre">{['Afrobeats', 'Hip hop', 'Pop', 'Gospel', 'R&B'].map(g => <option key={g}>{g}</option>)}</select>
      <button className="btn" disabled={busy || (!!job.id && !['completed', 'failed'].includes(job.status ?? ''))}>Generate song</button>
      {job.status && <p aria-live="polite">Status: {job.status}</p>}
      {job.audioUrl && <audio controls src={job.audioUrl} className="w-full" />}
      {err && <p role="alert" className="text-red-400">{err}</p>}
    </form>
  );
}
