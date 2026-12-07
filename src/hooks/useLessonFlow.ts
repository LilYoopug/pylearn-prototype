import { useMemo, useState } from "react";
import type { Exercise, Lesson } from "../data/curriculum";

export type Value = string | string[];
export const isCorrect = (ex: Exercise, v: Value) =>
  ex.type === "arrange" ? (v as string[]).join(" ") === ex.answer.join(" ") : v === ex.answer;
export const answerText = (ex: Exercise) => (ex.type === "arrange" ? ex.answer.join(" ") : ex.answer);
const MAX_HEARTS = 5;

// Wrong answers are re-queued to the end, like ludolang / Duolingo.
export function useLessonFlow(lesson: Lesson) {
  const total = lesson.exercises.length;
  const [queue, setQueue] = useState<Exercise[]>(() => lesson.exercises);
  const [value, setValue] = useState<Value | null>(null);
  const [verdict, setVerdict] = useState<null | boolean>(null);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [mistakes, setMistakes] = useState(0);
  const [answered, setAnswered] = useState(0);
  const current = queue[0];
  const done = queue.length === 0;
  const failed = hearts === 0;
  const progress = useMemo(() => (total - Math.min(queue.length, total)) / total, [queue.length, total]);

  const check = () => {
    if (value === null || verdict !== null) return;
    const ok = isCorrect(current, value);
    setVerdict(ok); setAnswered((n) => n + 1);
    if (!ok) { setHearts((h) => h - 1); setMistakes((m) => m + 1); }
  };
  const next = () => {
    setQueue((q) => (verdict ? q.slice(1) : [...q.slice(1), q[0]]));
    setValue(null); setVerdict(null);
  };
  const accuracy = answered ? Math.round(((answered - mistakes) / answered) * 100) : 100;
  return { current, value, setValue, verdict, hearts, maxHearts: MAX_HEARTS, done, failed, progress, check, next, accuracy, mistakes };
}
