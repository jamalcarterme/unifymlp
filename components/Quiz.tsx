// Question cards and marked results, shared by both quiz screens.
export function Question({ q, n }: { q: any; n: number }) {
  return (<div role="group" aria-labelledby={`${q.id}-t`} className="card min-w-0 space-y-3 break-words">
    <p id={`${q.id}-t`} className="font-bold">{n}. {q.text}</p>
    {q.options ? q.options.map((o: string) => <label key={o} className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3"><input type="radio" name={q.id} value={o} required className="mt-1 shrink-0" /><span className="min-w-0">{o}</span></label>)
      : <input name={q.id} aria-labelledby={`${q.id}-t`} className="field" required />}
  </div>);
}
export function Results({ results }: { results: any[] }) {
  return (<div className="space-y-3">{results.map((r, i) => { const ok = r.correct === true || r.correct === 'Yes'; return (<div key={i} className={`card space-y-1 break-words border-l-4 text-sm ${ok ? '!border-l-green-600' : '!border-l-red-600'}`}>
    <p className="font-bold">{ok ? '✓' : '✗'} {r.question}</p>
    <p>Your answer: {r.yours || 'none'}</p>
    {!ok && <><p className="font-semibold">Correct answer: {r.answer}</p>{r.why && <p><b>Why yours is wrong:</b> {r.why}</p>}</>}
    {r.explanation && <p className="text-mute">{ok ? '' : 'Why it is correct: '}{r.explanation}</p>}
  </div>); })}</div>);
}
