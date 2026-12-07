import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Code, { highlight } from "../../components/Code";
import { Alert, Check, Close, Heart, Play, Speaker, Target, Trophy } from "../../components/Icons";
import { allLessons, type Lesson } from "../../data/curriculum";
import { Burst, CountUp, bottomUp, isMuted, sfx, toggleMute } from "../../fx/fx";
import { completeLesson, useStore } from "../../store/store";
import CodeEditor from "../../components/CodeEditor";
import { runPython, type PyRunResult } from "../../lib/pythonRunner";
import type { Slide } from "../../data/slideTypes";

type QuizReviewItem = {
  slideIdx: number;
  kind: "choice" | "cloze" | "arrange" | "code";
  prompt: string;
  wrongAttempts: string[];
  errors: string[];
  finalAnswer: string;
  correctAnswer: string;
  why: string;
  passed: boolean;
};

export default function ClassicLessonPage({
  lesson,
  slides,
}: {
  lesson: Lesson;
  slides: Slide[];
}) {
  const nav = useNavigate();
  const store = useStore();
  const saved = useRef(false);
  const replay = useRef(store.completed.includes(lesson.id));
  const runErrorsRef = useRef<Record<number, string[]>>({});

  const [slideIdx, setSlideIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [muted, setMuted] = useState(isMuted());
  const [reviewItems, setReviewItems] = useState<QuizReviewItem[]>([]);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong">("all");

  const [studyOut, setStudyOut] = useState<{ ok: boolean; text: string; empty?: boolean } | null>(null);
  const [picked, setPicked] = useState<string | string[] | null>(() =>
    slides[0]?.kind === "arrange" ? [] : null
  );
  const [codeVal, setCodeVal] = useState(() =>
    slides[0]?.kind === "code" ? slides[0].starter : ""
  );
  const [codeRun, setCodeRun] = useState<PyRunResult | null>(null);
  const [checked, setChecked] = useState<{ ok: boolean; msg: string } | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const slide = slides[slideIdx];
  const curLessonIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = curLessonIdx >= 0 ? allLessons[curLessonIdx + 1] : undefined;
  const xp = replay.current ? 5 : Math.max(5, 15 - mistakes * 3);

  useEffect(() => {
    if (done && !saved.current) {
      saved.current = true;
      completeLesson(lesson.id, xp);
    }
  }, [done, lesson.id, xp]);

  const resetSlideState = (nextSlide?: Slide) => {
    setStudyOut(null);
    setPicked(nextSlide?.kind === "arrange" ? [] : null);
    setCodeVal(nextSlide?.kind === "code" ? nextSlide.starter : "");
    setCodeRun(null);
    setChecked(null);
  };

  const advance = () => {
    if (slideIdx + 1 >= slides.length) {
      sfx("done");
      setDone(true);
    } else {
      const next = slideIdx + 1;
      setSlideIdx(next);
      resetSlideState(slides[next]);
    }
  };

  const penalize = () => {
    setMistakes((m) => m + 1);
    setHearts((h) => {
      const next = h - 1;
      if (next <= 0) setTimeout(() => setFailed(true), 450);
      return Math.max(0, next);
    });
  };

  const recordReview = (
    kind: QuizReviewItem["kind"],
    prompt: string,
    userAnswer: string,
    correctAnswer: string,
    why: string,
    ok: boolean,
    errMsg?: string
  ) => {
    const runErrs = runErrorsRef.current[slideIdx] ?? [];
    setReviewItems((prev) => {
      const idx = prev.findIndex((x) => x.slideIdx === slideIdx);
      if (idx === -1) {
        return [
          ...prev,
          {
            slideIdx,
            kind,
            prompt,
            wrongAttempts: ok ? [] : [userAnswer],
            errors: errMsg ? [...runErrs, errMsg] : [...runErrs],
            finalAnswer: userAnswer,
            correctAnswer,
            why,
            passed: ok,
          },
        ];
      }
      const next = [...prev];
      const cur = next[idx];
      next[idx] = {
        ...cur,
        wrongAttempts: ok ? cur.wrongAttempts : [...cur.wrongAttempts, userAnswer],
        errors: errMsg ? [...cur.errors, errMsg] : cur.errors,
        finalAnswer: userAnswer,
        passed: ok,
      };
      return next;
    });
    if (runErrs.length) runErrorsRef.current[slideIdx] = [];
  };

  const checkQuiz = () => {
    if (slide.kind === "choice" || slide.kind === "cloze") {
      const ok = picked === slide.answer;
      const ansText = String(picked ?? "");
      sfx(ok ? "correct" : "incorrect");
      if (!ok) penalize();
      setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
      recordReview(slide.kind, slide.prompt, ansText, slide.answer, slide.why, ok);
      setChecked({
        ok,
        msg: ok ? "Bagus!" : `${slide.answer} — ${slide.why}`,
      });
    } else if (slide.kind === "arrange") {
      const arr = (picked as string[]) ?? [];
      const ok = arr.length === slide.answer.length && arr.every((t, i) => t === slide.answer[i]);
      const ansText = arr.join(" ");
      const correctText = slide.answer.join(" ");
      sfx(ok ? "correct" : "incorrect");
      if (!ok) penalize();
      setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
      recordReview("arrange", slide.prompt, ansText, correctText, slide.why, ok);
      setChecked({
        ok,
        msg: ok ? "Sintaks rapi!" : `${correctText} — ${slide.why}`,
      });
    } else if (slide.kind === "code") {
      const res = runPython(codeVal);
      setCodeRun(res);
      if (!res.ok) {
        sfx("incorrect");
        penalize();
        setScore((s) => ({ ...s, total: s.total + 1 }));
        const errTxt = res.error || "Periksa kode kamu.";
        const fullErr = res.explanation ? `${errTxt} (${res.explanation})` : errTxt;
        recordReview("code", slide.prompt, codeVal, slide.expectedOut, slide.why, false, fullErr);
        setChecked({ ok: false, msg: res.explanation || res.error || "Periksa kode kamu." });
        return;
      }
      const out = res.output.join("\n").trim();
      const ok = out === slide.expectedOut.trim();
      sfx(ok ? "correct" : "incorrect");
      if (!ok) penalize();
      setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
      recordReview(
        "code",
        slide.prompt,
        codeVal,
        slide.expectedOut,
        slide.why,
        ok,
        ok ? undefined : `Output "${out || "(kosong)"}" (seharusnya "${slide.expectedOut}")`
      );
      setChecked({
        ok,
        msg: ok ? "Output sesuai!" : `Hasil: "${out || "(kosong)"}" — ${slide.why}`,
      });
    }
  };

  if (failed) {
    return (
      <div className="center end">
        <div className="big">
          <Heart s={96} dim />
        </div>
        <h1>Nyawa habis</h1>
        <p>Kesalahan itu wajar. Pelajari lagi kartu materinya, lalu coba level ini kembali.</p>
        <button className="btn primary" onClick={() => nav(0)}>
          Coba lagi
        </button>
        <button className="btn ghost" onClick={() => nav("/")}>
          Kembali ke jalur
        </button>
      </div>
    );
  }

  if (done) {
    const accuracy = score.total > 0 ? Math.round((score.right / score.total) * 100) : 100;
    const firstTryRight = reviewItems.filter((item) => item.passed && item.wrongAttempts.length === 0).length;
    const issueCount = reviewItems.filter(
      (item) => !item.passed || item.wrongAttempts.length > 0 || item.errors.length > 0
    ).length;
    const shownItems =
      reviewFilter === "wrong"
        ? reviewItems.filter(
            (item) => !item.passed || item.wrongAttempts.length > 0 || item.errors.length > 0
          )
        : reviewItems;

    return (
      <MotionConfig reducedMotion="user">
        <div className="rev-page">
          <div className="rev-head">
            <motion.div
              className="rev-hero-ic"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 16 }}
            >
              <Trophy s={64} />
            </motion.div>
            <h1>{lesson.title} selesai</h1>
            <p className="rev-sub">
              {mistakes === 0
                ? "Mantap! Semua pertanyaan berhasil dijawab tanpa kesalahan."
                : `Ada ${mistakes} percobaan salah pada sesi ini. Cek ringkasan dan jawaban benarnya di bawah.`}
            </p>
          </div>

          <div className="results">
            <div className="res acc">
              <Target s={30} />
              <b><CountUp to={accuracy} suffix="%" /></b>Akurasi
            </div>
            <div className="res blue">
              <Check s={28} />
              <b>{firstTryRight}/{reviewItems.length}</b>Langsung benar
            </div>
            <div className={"res " + (mistakes > 0 ? "bad" : "mute")}>
              <Close s={28} />
              <b><CountUp to={mistakes} /></b>Percobaan salah
            </div>
          </div>

          {reviewItems.length > 0 && (
            <section className="rev-sec">
              <div className="rev-sec-head">
                <h2>Review Hasil Jawaban</h2>
                {issueCount > 0 && (
                  <div className="rev-filters">
                    <button
                      type="button"
                      className={"rev-filter" + (reviewFilter === "all" ? " on" : "")}
                      onClick={() => setReviewFilter("all")}
                    >
                      Semua ({reviewItems.length})
                    </button>
                    <button
                      type="button"
                      className={"rev-filter" + (reviewFilter === "wrong" ? " on" : "")}
                      onClick={() => setReviewFilter("wrong")}
                    >
                      Perlu Dicek ({issueCount})
                    </button>
                  </div>
                )}
              </div>

              <div className="rev-list">
                {shownItems.map((item) => {
                  const hasMistake =
                    !item.passed || item.wrongAttempts.length > 0 || item.errors.length > 0;
                  const cardTone = !item.passed ? "bad" : hasMistake ? "warn" : "good";
                  const qNum = reviewItems.findIndex((x) => x.slideIdx === item.slideIdx) + 1;
                  const isCodeLike =
                    item.kind === "cloze" || item.kind === "arrange" || item.kind === "code";

                  return (
                    <article key={item.slideIdx} className={"rev-card " + cardTone}>
                      <div className="rev-card-top">
                        <span className="rev-q">
                          {qNum}. {item.prompt}
                        </span>
                        <span className={"rev-pill " + cardTone}>
                          {!item.passed
                            ? "Salah"
                            : item.wrongAttempts.length > 0
                            ? `Benar (${item.wrongAttempts.length}x salah)`
                            : "Benar"}
                        </span>
                      </div>

                      {item.kind === "code" ? (
                        <div className="rev-rows">
                          {item.errors.length > 0 && (
                            <div className="rev-err-list">
                              {item.errors.map((err, ei) => (
                                <div key={ei} className="rev-err-item">
                                  <div className="rev-err-top">
                                    <b>Percobaan #{ei + 1} gagal</b>
                                  </div>
                                  <p className="rev-err-msg mono">{err}</p>
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="lab-snippet-box">
                            <div className="lab-snippet-bar">
                              <span>Kode Kamu</span>
                              <span>Target output: {item.correctAnswer}</span>
                            </div>
                            <pre className="lab-snippet-pre mono">
                              {item.finalAnswer.split("\n").map((ln, li) => (
                                <div key={li}>{highlight(ln)}</div>
                              ))}
                            </pre>
                          </div>
                        </div>
                      ) : (
                        <div className="rev-rows">
                          <div className={"rev-row" + (item.passed ? "" : " bad")}>
                            <small>Jawaban kamu</small>
                            <span className={"rev-val" + (isCodeLike ? " mono" : "")}>
                              {item.finalAnswer}
                            </span>
                          </div>
                          {!item.passed && (
                            <div className="rev-row good">
                              <small>Jawaban yang benar</small>
                              <span className={"rev-val" + (isCodeLike ? " mono" : "")}>
                                {item.correctAnswer}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <p className="rev-why">{item.why}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <div className="rev-foot">
            <button type="button" className="btn sec" onClick={() => nav("/")}>
              Kembali
            </button>
            {nextLesson && (
              <button
                type="button"
                className="btn primary"
                onClick={() => nav(`/lesson/${nextLesson.id}`)}
              >
                Lanjut
              </button>
            )}
          </div>
        </div>
      </MotionConfig>
    );
  }

  const progress = (slideIdx + (checked?.ok ? 1 : 0)) / slides.length;
  const canCheck =
    slide.kind === "code"
      ? Boolean(codeVal.trim())
      : slide.kind === "arrange"
      ? ((picked as string[]) ?? []).length > 0
      : picked !== null;

  return (
    <div className="lesson">
      <header className="lhead">
        <button className="x" aria-label="Keluar dari pelajaran" onClick={() => setConfirmExit(true)}>
          <Close s={22} />
        </button>
        <div
          className="bar"
          role="progressbar"
          aria-valuenow={Math.round(progress * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i style={{ width: `${Math.max(progress * 100, 6)}%` }} />
        </div>
        <button
          className="x snd"
          aria-label={muted ? "Nyalakan suara" : "Matikan suara"}
          onClick={() => setMuted(toggleMute())}
        >
          <Speaker off={muted} />
        </button>
        <span className="hearts" aria-label={`Sisa ${hearts} nyawa`}>
          <span key={hearts} className="heartpop">
            <Heart s={28} />
          </span>
          {hearts}
        </span>
      </header>

      <section className="body" key={`${lesson.id}-${slideIdx}`}>
        {slide.kind === "study" ? (
          <>
            <h1 className="prompt">{slide.title}</h1>
            <p className="lab-desc">{slide.body}</p>
            {slide.tip && <p className="lab-study-tip">{slide.tip}</p>}

            <Code code={slide.code} />

            {slide.runnable && (
              <div className="lab-study-run">
                <button
                  type="button"
                  className="chip"
                  onClick={() => {
                    const res = runPython(slide.code);
                    const out = res.ok ? res.output.join("\n") : res.error || "Error";
                    setStudyOut({
                      ok: res.ok,
                      text: out || "(tidak ada output)",
                      empty: res.ok && !out,
                    });
                  }}
                >
                  <Play s={14} /> Jalankan Contoh
                </button>
                {studyOut && (
                  <div className={"lab-term" + (studyOut.ok ? "" : " err")}>
                    <div className="lab-term-head">&gt;_ Output</div>
                    {studyOut.empty ? (
                      <p className="lab-term-hint">{studyOut.text}</p>
                    ) : (
                      <pre className="lab-term-body mono">{studyOut.text}</pre>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <h1 className="prompt">{slide.prompt}</h1>

            {(slide.kind === "choice" || slide.kind === "cloze") && (
              <>
                {slide.code && (
                  <Code
                    code={slide.code}
                    blank={slide.kind === "cloze" ? (picked as string | null) : undefined}
                  />
                )}
                <div className={slide.kind === "cloze" ? "bank" : "options"} role="radiogroup">
                  {slide.options.map((opt) => {
                    const cls =
                      checked === null
                        ? picked === opt
                          ? " on"
                          : ""
                        : opt === slide.answer
                        ? " right"
                        : picked === opt
                        ? " wrong"
                        : "";
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={picked === opt}
                        disabled={checked !== null}
                        className={(slide.kind === "cloze" ? "chip mono" : "opt") + cls}
                        onClick={() => setPicked(opt)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {slide.kind === "arrange" && (
              <>
                <div
                  className={"line" + (checked === null ? "" : checked.ok ? " right" : " wrong")}
                  aria-label="Jawabanmu"
                >
                  {((picked as string[]) ?? []).length === 0 && (
                    <span className="hint">Ketuk potongan sesuai urutan</span>
                  )}
                  {((picked as string[]) ?? []).map((tok, i) => (
                    <button
                      key={`${tok}-${i}`}
                      type="button"
                      className="chip mono"
                      disabled={checked !== null}
                      onClick={() =>
                        setPicked(((picked as string[]) ?? []).filter((_, j) => j !== i))
                      }
                    >
                      {tok}
                    </button>
                  ))}
                </div>
                <div className="bank">
                  {(() => {
                    const chosen = (picked as string[]) ?? [];
                    const left = [...slide.tokens];
                    chosen.forEach((t) => {
                      const pos = left.indexOf(t);
                      if (pos !== -1) left.splice(pos, 1);
                    });
                    return left.map((tok, i) => (
                      <button
                        key={`${tok}-${i}`}
                        type="button"
                        className="chip mono"
                        disabled={checked !== null}
                        onClick={() => setPicked([...chosen, tok])}
                      >
                        {tok}
                      </button>
                    ));
                  })()}
                </div>
              </>
            )}

            {slide.kind === "code" && (
              <>
                <p className="lab-muted">{slide.goal}</p>
                <CodeEditor
                  value={codeVal}
                  onChange={(v) => {
                    setCodeVal(v);
                    if (checked) setChecked(null);
                  }}
                  onRun={checkQuiz}
                  errorLine={codeRun?.errorLine}
                  rows={5}
                />
                <div className="lab-toolbar">
                  <button
                    type="button"
                    className="btn blue"
                    onClick={() => {
                      const res = runPython(codeVal);
                      setCodeRun(res);
                      if (!res.ok) {
                        const msg = res.error || "Error sintaks";
                        const full = res.explanation ? `${msg} (${res.explanation})` : msg;
                        runErrorsRef.current[slideIdx] = [
                          ...(runErrorsRef.current[slideIdx] ?? []),
                          `Saat Jalankan: ${full}`,
                        ];
                      }
                    }}
                  >
                    ▶ JALANKAN
                  </button>
                </div>
                {codeRun && (
                  <div className={"lab-term" + (codeRun.ok ? "" : " err")}>
                    <div className="lab-term-head">&gt;_ Output</div>
                    {codeRun.output.length || codeRun.error ? (
                      <pre className="lab-term-body mono">
                        {codeRun.output.length ? codeRun.output.join("\n") : ""}
                        {codeRun.error ? (codeRun.output.length ? "\n" : "") + codeRun.error : ""}
                      </pre>
                    ) : (
                      <p className="lab-term-hint">(tidak ada output)</p>
                    )}
                  </div>
                )}
              </>
            )}
          </>
        )}
      </section>

      <footer
        className={"foot " + (checked === null ? "" : checked.ok ? "good" : "bad")}
        aria-live="polite"
      >
        <MotionConfig reducedMotion="user">
          <motion.div
            className="inner"
            key={slide.kind === "study" ? "study" : checked === null ? "idle" : checked.ok ? "ok" : "bad"}
            variants={bottomUp}
            initial={checked === null ? false : "initial"}
            animate="animate"
          >
            {checked?.ok && <Burst name="sparkle" size={150} className="sparklefx" />}
            {checked !== null && (
              <div className="fb">
                {checked.ok ? (
                  <>
                    <strong>Benar!</strong>
                    <span>{checked.msg}</span>
                  </>
                ) : (
                  <>
                    <strong>Kurang tepat</strong>
                    <span>{checked.msg}</span>
                  </>
                )}
              </div>
            )}

            {slide.kind === "study" ? (
              <button type="button" className="btn blue" onClick={advance}>
                PAHAM, LANJUT
              </button>
            ) : checked === null ? (
              <button type="button" className="btn primary" disabled={!canCheck} onClick={checkQuiz}>
                PERIKSA
              </button>
            ) : !checked.ok && slide.kind === "code" ? (
              <button
                type="button"
                className="btn danger"
                onClick={() => setChecked(null)}
                autoFocus
              >
                COBA LAGI
              </button>
            ) : (
              <button
                type="button"
                className={"btn " + (checked.ok ? "primary" : "danger")}
                onClick={advance}
                autoFocus
              >
                LANJUT
              </button>
            )}
          </motion.div>
        </MotionConfig>
      </footer>

      {confirmExit && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Keluar dari pelajaran?">
          <div className="sheet">
            <div className="rev-hero-ic gold">
              <Alert s={56} />
            </div>
            <h2>Tunggu! Progres pelajaran ini akan hilang jika kamu keluar sekarang</h2>
            <button className="btn blue" onClick={() => setConfirmExit(false)} autoFocus>
              LANJUT BELAJAR
            </button>
            <button className="btn ghost red" onClick={() => nav("/")}>
              AKHIRI PELAJARAN
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
