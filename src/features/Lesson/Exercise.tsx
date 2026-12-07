import type { Exercise } from "../../data/curriculum";
import type { Value } from "../../hooks/useLessonFlow";
import Code from "../../components/Code";

type P = { ex: Exercise; value: Value | null; onChange: (v: Value) => void; locked: boolean; verdict: boolean | null };

const stateOf = (o: string, ex: Exercise, value: Value | null, verdict: boolean | null) =>
  verdict === null ? (value === o ? " on" : "") : o === (ex as { answer: string }).answer ? " right" : value === o ? " wrong" : "";

export default function ExerciseView({ ex, value, onChange, locked, verdict }: P) {
  if (ex.type === "arrange") {
    const picked = (value as string[]) ?? [];
    const left = [...ex.tokens]; picked.forEach((t) => left.splice(left.indexOf(t), 1));
    return (
      <>
        <h1 className="prompt">{ex.prompt}</h1>
        <div className={"line" + (verdict === null ? "" : verdict ? " right" : " wrong")} aria-label="Jawabanmu">
          {picked.length === 0 && <span className="hint">Ketuk potongan sesuai urutan</span>}
          {picked.map((t, i) => <button key={i} className="chip mono" disabled={locked}
            onClick={() => onChange(picked.filter((_, j) => j !== i))}>{t}</button>)}
        </div>
        <div className="bank">{left.map((t, i) => <button key={t + i} className="chip mono" disabled={locked}
          onClick={() => onChange([...picked, t])}>{t}</button>)}</div>
      </>
    );
  }
  const code = ex.code;
  return (
    <>
      <h1 className="prompt">{ex.prompt}</h1>
      {code && <Code code={code} blank={ex.type === "cloze" ? (value as string) : undefined} />}
      <div className={ex.type === "cloze" ? "bank" : "options"} role="radiogroup">
        {ex.options.map((o) => (
          <button key={o} role="radio" aria-checked={value === o} disabled={locked}
            className={(ex.type === "cloze" ? "chip mono" : "opt") + stateOf(o, ex, value, verdict)}
            onClick={() => onChange(o)}>{o}</button>
        ))}
      </div>
    </>
  );
}
