import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Code, { highlight } from "../../components/Code";
import { Check, Close, Heart, Speaker, Target, Trophy } from "../../components/Icons";
import { allLessons, units } from "../../data/curriculum";
import { MODULE_EXAMS, type ExamSpec } from "../../data/exams";
import { Burst, CountUp, bottomUp, isMuted, sfx, toggleMute } from "../../fx/fx";
import { completeLessons } from "../../store/store";
import CodeEditor from "../../components/CodeEditor";
import { runPython, type PyRunResult } from "../../lib/pythonRunner";

type ExamQuizLog = {
  step: number;
  prompt: string;
  isCodeLike: boolean;
  userAnswer: string;
  correctAnswer: string;
  ok: boolean;
};

type ExamErrorLog = {
  id: number;
  source: "run" | "submit";
  message: string;
  explanation?: string;
  line?: number;
  count: number;
};

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ModuleExamPage({ unitIdProp }: { unitIdProp?: string }) {
  const params = useParams();
  const [search] = useSearchParams();
  const unitId = unitIdProp ?? params.unitId ?? "u1";
  const jumpToId = search.get("jumpTo");
  const exam = MODULE_EXAMS[unitId];

  if (!exam) {
    return (
      <div className="center">
        <p>Ujian tidak ditemukan.</p>
      </div>
    );
  }

  return <ExamSession key={`${unitId}-${jumpToId ?? "end"}`} exam={exam} jumpToId={jumpToId} />;
}

function ExamSession({ exam, jumpToId }: { exam: ExamSpec; jumpToId: string | null }) {
  const nav = useNavigate();
  const jumpUnit = jumpToId ? units.find((u) => u.id === jumpToId) : null;

  const [stage, setStage] = useState<"intro" | "exam" | "passed" | "failed">("intro");
  const [step, setStep] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [timeLeft, setTimeLeft] = useState(exam.seconds);
  const [picked, setPicked] = useState<string | string[] | null>(
    exam.quizzes[0].kind === "arrange" ? [] : null
  );
  const [verdict, setVerdict] = useState<boolean | null>(null);
  const [quizScore, setQuizScore] = useState({ right: 0, total: 0 });
  const [muted, setMuted] = useState(isMuted());

  const [caseCode, setCaseCode] = useState(exam.starter);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [caseRes, setCaseRes] = useState<PyRunResult | null>(null);
  const [objPasses, setObjPasses] = useState<boolean[] | null>(null);
  const [quizLogs, setQuizLogs] = useState<ExamQuizLog[]>([]);
  const [caseWrongTries, setCaseWrongTries] = useState(0);
  const [caseErrorLogs, setCaseErrorLogs] = useState<ExamErrorLog[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1400);
  };

  const pushCaseError = (
    source: "run" | "submit",
    message: string,
    explanation?: string,
    line?: number
  ) => {
    setCaseErrorLogs((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.source === source && last.message === message && last.line === line) {
        return [...prev.slice(0, -1), { ...last, count: last.count + 1 }];
      }
      return [...prev, { id: prev.length + 1, source, message, explanation, line, count: 1 }];
    });
  };

  useEffect(() => {
    if (stage !== "exam") return;
    if (timeLeft <= 0) {
      sfx("incorrect");
      setStage("failed");
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [stage, timeLeft]);

  const startExam = () => {
    setStep(0);
    setHearts(3);
    setTimeLeft(exam.seconds);
    setPicked(exam.quizzes[0].kind === "arrange" ? [] : null);
    setVerdict(null);
    setQuizScore({ right: 0, total: 0 });
    setCaseCode(exam.starter);
    setCaseRes(null);
    setObjPasses(null);
    setQuizLogs([]);
    setCaseWrongTries(0);
    setCaseErrorLogs([]);
    setStage("exam");
  };

  const applyPassToStore = () => {
    if (jumpToId) {
      const targetIdx = units.findIndex((u) => u.id === jumpToId);
      const unlockIds =
        targetIdx > 0
          ? units.slice(0, targetIdx).flatMap((u) => u.lessons.map((l) => l.id))
          : [exam.examLessonId];
      completeLessons(unlockIds, 25);
    } else {
      completeLessons([exam.examLessonId], 25);
    }
  };

  const checkQuiz = () => {
    const q = exam.quizzes[step];
    let ok = false;
    let userAns = "";
    let correctAns = "";
    if (q.kind === "arrange") {
      const arr = (picked as string[]) ?? [];
      ok = arr.length === q.answer.length && arr.every((t, i) => t === q.answer[i]);
      userAns = arr.join(" ");
      correctAns = q.answer.join(" ");
    } else {
      ok = picked === q.answer;
      userAns = String(picked ?? "");
      correctAns = q.answer;
    }
    sfx(ok ? "correct" : "incorrect");
    setVerdict(ok);
    setQuizScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    setQuizLogs((prev) => [
      ...prev,
      {
        step,
        prompt: q.prompt,
        isCodeLike: q.kind !== "choice",
        userAnswer: userAns,
        correctAnswer: correctAns,
        ok,
      },
    ]);
    if (!ok) {
      setHearts((h) => {
        const next = h - 1;
        if (next <= 0) setTimeout(() => setStage("failed"), 450);
        return Math.max(0, next);
      });
    }
  };

  const nextStep = () => {
    const next = step + 1;
    setStep(next);
    setVerdict(null);
    if (next < exam.quizzes.length) {
      setPicked(exam.quizzes[next].kind === "arrange" ? [] : null);
    }
  };

  const runCaseStudy = (submit = false) => {
    const res = runPython(caseCode);
    setCaseRes(res);
    const results = exam.objectives.map((obj) => obj.check(caseCode, res));
    setObjPasses(results);

    if (!submit) {
      if (!res.ok) {
        sfx("incorrect");
        pushCaseError("run", res.error || "Error sintaks/runtime.", res.explanation, res.errorLine);
      }
      return;
    }

    if (res.ok && results.every(Boolean)) {
      sfx("done");
      applyPassToStore();
      setStage("passed");
    } else {
      sfx("incorrect");
      setCaseWrongTries((c) => c + 1);
      if (!res.ok) {
        pushCaseError("submit", res.error || "Kode menghasilkan error.", res.explanation, res.errorLine);
      } else {
        const failedLabels = exam.objectives.filter((_, i) => !results[i]).map((o) => o.label);
        pushCaseError(
          "submit",
          `Objektif belum terpenuhi: ${failedLabels.join(", ")}`,
          undefined,
          res.errorLine
        );
      }
      setHearts((h) => {
        const next = h - 1;
        if (next <= 0) setStage("failed");
        return Math.max(0, next);
      });
    }
  };

  if (stage === "intro") {
    return (
      <div className="lesson">
        <header className="lhead">
          <button className="x" aria-label="Kembali ke jalur" onClick={() => nav("/")}>
            <Close s={22} />
          </button>
        </header>
        <div className="center end ob-brief">
          <div className="mat-trophy-hero">
            <Trophy s={68} />
          </div>
          <small className="lab-tag blue">
            {jumpUnit ? `Lompat ke ${jumpUnit.title}` : "Ujian Akhir Modul"}
          </small>
          <h1>{exam.title}</h1>
          <p>
            {jumpUnit
              ? `Lulus ujian berwaktu untuk ${exam.moduleTitle} agar langsung melompat ke ${jumpUnit.title}.`
              : `Selesaikan kuis berwaktu + studi kasus coding ini untuk menguasai ${exam.moduleTitle}.`}
          </p>
          <div className="ob-brief-grid">
            <div className="statbox">
              <b>{exam.quizzes.length} Kuis</b>
              <span>Tanpa bantuan Materi</span>
            </div>
            <div className="statbox">
              <b>1 Studi Kasus</b>
              <span>Objektif + Kode</span>
            </div>
            <div className="statbox">
              <b>{fmtTime(exam.seconds)}</b>
              <span>Timer hitung mundur</span>
            </div>
            <div className="statbox">
              <b>3 Nyawa</b>
              <span>Batas kesalahan</span>
            </div>
          </div>
          <div className="rev-foot">
            <button type="button" className="btn sec" onClick={() => nav("/")}>
              Kembali
            </button>
            <button type="button" className="btn primary" onClick={startExam}>
              Mulai Ujian
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "passed") {
    const acc = quizScore.total > 0 ? Math.round((quizScore.right / quizScore.total) * 100) : 100;
    const quizWrongCount = quizScore.total - quizScore.right;
    const totalWrong = quizWrongCount + caseWrongTries;
    const examIdx = allLessons.findIndex((l) => l.id === exam.examLessonId);
    const nextLesson = examIdx >= 0 ? allLessons[examIdx + 1] : undefined;
    const nextHref = jumpUnit
      ? jumpUnit.lessons[0]
        ? `/lesson/${jumpUnit.lessons[0].id}`
        : null
      : nextLesson
      ? `/lesson/${nextLesson.id}`
      : null;

    return (
      <MotionConfig reducedMotion="user">
        <div className="lesson">
          <header className="lhead">
            <button className="x" aria-label="Kembali ke jalur" onClick={() => nav("/")}>
              <Close s={22} />
            </button>
          </header>
          <div className="rev-page">
            <div className="rev-head">
              <motion.div
                className="rev-hero-ic gold"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 16 }}
              >
                <Trophy s={64} />
              </motion.div>
              <h1>{jumpUnit ? `${jumpUnit.title} Terbuka!` : `${exam.title} Lulus!`}</h1>
              <p className="rev-sub">
                {jumpUnit
                  ? `Semua level sebelumnya selesai. Kamu sekarang bisa langsung mulai di ${jumpUnit.title}.`
                  : exam.targetModule
                  ? `Kamu berhasil membuka ${exam.targetModule}.`
                  : `Kamu telah menyelesaikan seluruh jalur belajar ${units.length} modul Python!`}
              </p>
            </div>

            <div className="results">
              <div className="res acc">
                <Target s={30} />
                <b><CountUp to={acc} suffix="%" /></b>Skor kuis
              </div>
              <div className={"res " + (totalWrong > 0 ? "bad" : "mute")}>
                <Close s={28} />
                <b><CountUp to={totalWrong} suffix="x" /></b>Percobaan salah
              </div>
              <div className="res blue">
                <Check s={28} />
                <b>Lulus</b>Studi Kasus
              </div>
            </div>

            {quizLogs.length > 0 && (
              <section className="rev-sec">
                <div className="rev-sec-head">
                  <h2>Review Jawaban Kuis</h2>
                </div>
                <div className="rev-list">
                  {quizLogs.map((q) => (
                    <article key={q.step} className={"rev-card " + (q.ok ? "good" : "bad")}>
                      <div className="rev-card-top">
                        <span className="rev-q">
                          {q.step + 1}. {q.prompt}
                        </span>
                        <span className={"rev-pill " + (q.ok ? "good" : "bad")}>
                          {q.ok ? "Benar" : "Salah"}
                        </span>
                      </div>
                      <div className="rev-rows">
                        <div className={"rev-row" + (q.ok ? "" : " bad")}>
                          <small>Jawaban kamu</small>
                          <span className={"rev-val" + (q.isCodeLike ? " mono" : "")}>
                            {q.userAnswer}
                          </span>
                        </div>
                        {!q.ok && (
                          <div className="rev-row good">
                            <small>Jawaban yang benar</small>
                            <span className={"rev-val" + (q.isCodeLike ? " mono" : "")}>
                              {q.correctAnswer}
                            </span>
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section className="rev-sec">
              <div className="rev-sec-head">
                <h2>Review Studi Kasus</h2>
                <span className={"rev-pill " + (caseWrongTries > 0 ? "bad" : "good")}>
                  {caseWrongTries}x salah
                </span>
              </div>

              <div className="lab-snippet-box">
                <div className="lab-snippet-bar">
                  <span>Kode Kamu · ujian_case.py</span>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => copyText(caseCode, "exam-yours")}
                  >
                    {copiedId === "exam-yours" ? "Disalin!" : "Salin"}
                  </button>
                </div>
                <pre className="lab-snippet-pre mono">
                  {caseCode.split("\n").map((ln, i) => (
                    <div key={i}>{highlight(ln)}</div>
                  ))}
                </pre>
              </div>

              {caseErrorLogs.length === 0 ? (
                <div className="rev-empty-ok">
                  <Check s={20} />
                  <span>Tidak ada error sebelumnya pada studi kasus.</span>
                </div>
              ) : (
                <div className="rev-err-list">
                  {caseErrorLogs.map((err, i) => (
                    <div key={err.id} className={"rev-err-item" + (err.source === "run" ? " run" : "")}>
                      <div className="rev-err-top">
                        <b>
                          {err.source === "submit" ? "Saat Kirim" : "Saat Uji Coba"}
                          {err.line ? ` · Baris ${err.line}` : ""}
                        </b>
                        <span>
                          #{i + 1}
                          {err.count > 1 ? ` (terulang ${err.count}x)` : ""}
                        </span>
                      </div>
                      <p className="rev-err-msg mono">{err.message}</p>
                      {err.explanation && <p className="rev-err-exp">{err.explanation}</p>}
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className="rev-foot">
              <button type="button" className="btn sec" onClick={() => nav("/")}>
                Kembali
              </button>
              {nextHref && (
                <button type="button" className="btn primary" onClick={() => nav(nextHref)}>
                  Lanjut
                </button>
              )}
            </div>
          </div>
        </div>
      </MotionConfig>
    );
  }

  if (stage === "failed") {
    return (
      <div className="lesson">
        <header className="lhead">
          <button className="x" aria-label="Kembali ke jalur" onClick={() => nav("/")}>
            <Close s={22} />
          </button>
        </header>
        <div className="center end">
          <div className="big">
            <Heart s={92} dim />
          </div>
          <h1>{timeLeft <= 0 ? "Waktu Habis!" : "Nyawa Habis"}</h1>
          <p>Pelajari ulang topik di Materi atau ulangi {exam.title}.</p>
          <div className="rev-foot">
            <button type="button" className="btn sec" onClick={() => nav("/")}>
              Kembali
            </button>
            <button type="button" className="btn primary" onClick={startExam}>
              Ulangi Ujian
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalSteps = exam.quizzes.length + 1;
  const isCaseStudy = step >= exam.quizzes.length;
  const curQuiz = !isCaseStudy ? exam.quizzes[step] : null;
  const progress = (step + (verdict ? 1 : 0)) / totalSteps;

  return (
    <div className="lesson">
      <header className="lhead">
        <button className="x" aria-label="Keluar dari ujian" onClick={() => nav("/")}>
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
        <span className={"ob-timer" + (timeLeft <= 30 ? " warn" : "")} aria-label="Timer ujian">
          ⏱ {fmtTime(timeLeft)}
        </span>
        <button
          className="x snd"
          aria-label={muted ? "Nyalakan suara" : "Matikan suara"}
          onClick={() => setMuted(toggleMute())}
        >
          <Speaker off={muted} />
        </button>
        <span className="hearts" aria-label={`Sisa ${hearts} nyawa`}>
          <span key={hearts} className="heartpop">
            <Heart s={26} />
          </span>
          {hearts}
        </span>
      </header>

      {!isCaseStudy && curQuiz ? (
        <>
          <section className="body" key={`ex-${step}`}>
            <div className="lab-slide-badge quiz">
              <span>
                KUIS UJIAN · {step + 1}/{exam.quizzes.length} (TANPA MATERI)
              </span>
            </div>

            <h1 className="prompt">{curQuiz.prompt}</h1>

            {(curQuiz.kind === "choice" || curQuiz.kind === "cloze") && (
              <>
                {curQuiz.code && (
                  <Code
                    code={curQuiz.code}
                    blank={curQuiz.kind === "cloze" ? (picked as string | null) : undefined}
                  />
                )}
                <div className={curQuiz.kind === "cloze" ? "bank" : "options"} role="radiogroup">
                  {curQuiz.options.map((opt) => {
                    const cls =
                      verdict === null
                        ? picked === opt
                          ? " on"
                          : ""
                        : opt === curQuiz.answer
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
                        disabled={verdict !== null}
                        className={(curQuiz.kind === "cloze" ? "chip mono" : "opt") + cls}
                        onClick={() => setPicked(opt)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {curQuiz.kind === "arrange" && (
              <>
                <div className={"line" + (verdict === null ? "" : verdict ? " right" : " wrong")}>
                  {((picked as string[]) ?? []).length === 0 && (
                    <span className="hint">Ketuk potongan sesuai urutan</span>
                  )}
                  {((picked as string[]) ?? []).map((tok, i) => (
                    <button
                      key={`${tok}-${i}`}
                      type="button"
                      className="chip mono"
                      disabled={verdict !== null}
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
                    const left = [...curQuiz.tokens];
                    chosen.forEach((t) => {
                      const pos = left.indexOf(t);
                      if (pos !== -1) left.splice(pos, 1);
                    });
                    return left.map((tok, i) => (
                      <button
                        key={`${tok}-${i}`}
                        type="button"
                        className="chip mono"
                        disabled={verdict !== null}
                        onClick={() => setPicked([...chosen, tok])}
                      >
                        {tok}
                      </button>
                    ));
                  })()}
                </div>
              </>
            )}
          </section>

          <footer className={"foot " + (verdict === null ? "" : verdict ? "good" : "bad")}>
            <MotionConfig reducedMotion="user">
              <motion.div
                className="inner"
                key={verdict === null ? "idle" : verdict ? "ok" : "bad"}
                variants={bottomUp}
                initial={verdict === null ? false : "initial"}
                animate="animate"
              >
                {verdict && <Burst name="sparkle" size={140} className="sparklefx" />}
                {verdict !== null && (
                  <div className="fb">
                    {verdict ? (
                      <strong>Benar!</strong>
                    ) : (
                      <>
                        <strong>Kurang tepat</strong>
                        <span>
                          Jawaban:{" "}
                          {curQuiz.kind === "choice" ? (
                            <b>{curQuiz.answer}</b>
                          ) : (
                            <code>
                              {curQuiz.kind === "arrange" ? curQuiz.answer.join(" ") : curQuiz.answer}
                            </code>
                          )}
                        </span>
                      </>
                    )}
                  </div>
                )}
                {verdict === null ? (
                  <button
                    type="button"
                    className="btn primary"
                    disabled={
                      curQuiz.kind === "arrange" ? ((picked as string[]) ?? []).length === 0 : !picked
                    }
                    onClick={checkQuiz}
                  >
                    PERIKSA
                  </button>
                ) : (
                  <button
                    type="button"
                    className={"btn " + (verdict ? "primary" : "danger")}
                    onClick={nextStep}
                    autoFocus
                  >
                    {step + 1 === exam.quizzes.length ? "MULAI STUDI KASUS" : "LANJUT"}
                  </button>
                )}
              </motion.div>
            </MotionConfig>
          </footer>
        </>
      ) : (
        <section className="body ob-case-body">
          <div className="ob-obj-card">
            <div className="ob-obj-head">
              <small className="lab-tag">UJIAN AKHIR BAGIAN 2 · STUDI KASUS</small>
              <h2>{exam.caseTitle}</h2>
              <p className="lab-desc">{exam.caseScenario}</p>
            </div>

            <div className="ob-obj-list">
              <span className="ob-obj-label">OBJEKTIF</span>
              {exam.objectives.map((obj, i) => {
                const state = objPasses ? (objPasses[i] ? "pass" : "fail") : "idle";
                return (
                  <div key={obj.label} className={"ob-obj-row " + state}>
                    <span className="ob-obj-dot">
                      {state === "pass" ? "✓" : state === "fail" ? "✕" : i + 1}
                    </span>
                    <span>{obj.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="widget lab-card">
            <div className="lab-filebar">
              <span className="lab-filetab">ujian_case.py</span>
              <button
                type="button"
                className="chip"
                onClick={() => {
                  setCaseCode(exam.starter);
                  setCaseRes(null);
                  setObjPasses(null);
                }}
              >
                Reset
              </button>
            </div>

            <CodeEditor
              value={caseCode}
              onChange={setCaseCode}
              onRun={() => runCaseStudy(false)}
              onCursorChange={setCursor}
              errorLine={caseRes?.errorLine}
              rows={7}
              label="Editor studi kasus ujian"
            />

            <div className="lab-editor-meta">
              <span>
                Baris {cursor.line}, Kol {cursor.col}
              </span>
            </div>

            <div className="lab-mk-actions">
              <button type="button" className="btn blue" onClick={() => runCaseStudy(false)}>
                ▶ UJI COBA
              </button>
              <button type="button" className="btn primary" onClick={() => runCaseStudy(true)}>
                ✓ KIRIM UJIAN
              </button>
            </div>
          </div>

          <div className={"lab-term" + (caseRes && !caseRes.ok ? " err" : "")}>
            <div className="lab-term-head">&gt;_ Terminal</div>
            {!caseRes ? (
              <p className="lab-term-hint">
                Tekan Uji Coba untuk memeriksa output kodemu terhadap objektif.
              </p>
            ) : caseRes.error || caseRes.output.length ? (
              <pre className="lab-term-body mono">
                {caseRes.error
                  ? `${caseRes.output.length ? caseRes.output.join("\n") + "\n" : ""}${caseRes.error}`
                  : caseRes.output.join("\n")}
              </pre>
            ) : (
              <p className="lab-term-hint">(tidak ada output)</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
