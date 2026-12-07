import { useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { highlight } from "../../components/Code";
import { Alert, Book, Check, Close, Lock, Speaker, Target, Trophy } from "../../components/Icons";
import { allLessons, type Lesson } from "../../data/curriculum";
import type { StudioLesson } from "../../data/studioLessons";
import { CountUp, isMuted, sfx, toggleMute } from "../../fx/fx";
import { completeLesson, useStore } from "../../store/store";
import CodeEditor from "../../components/CodeEditor";
import { runPython, type PyRunResult } from "../../lib/pythonRunner";

type CodeErrorLog = {
  id: number;
  source: "run" | "submit";
  message: string;
  explanation?: string;
  line?: number;
  count: number;
};

export default function MateriKodeLessonPage({
  lesson,
  spec,
}: {
  lesson: Lesson;
  spec: StudioLesson;
}) {
  const nav = useNavigate();
  const store = useStore();
  const saved = useRef(false);
  const replay = useRef(store.completed.includes(lesson.id));

  const [subTab, setSubTab] = useState<"learn" | "code">("learn");
  const [code, setCode] = useState(spec.starter);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [wrongTries, setWrongTries] = useState(0);
  const [errorLogs, setErrorLogs] = useState<CodeErrorLog[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [term, setTerm] = useState<{ res: PyRunResult; submitMsg?: { ok: boolean; msg: string } } | null>(null);

  const [passed, setPassed] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const [muted, setMuted] = useState(isMuted());

  const hintOpen = wrongTries >= 3;
  const solOpen = wrongTries >= 6;
  const lineCount = code.split("\n").length;
  const curLessonIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = curLessonIdx >= 0 ? allLessons[curLessonIdx + 1] : undefined;
  const xp = replay.current ? 5 : Math.max(5, 15 - wrongTries * 2);

  const copyText = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1400);
  };

  const pushErrorLog = (
    source: "run" | "submit",
    message: string,
    explanation?: string,
    line?: number
  ) => {
    setErrorLogs((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.source === source && last.message === message && last.line === line) {
        return [...prev.slice(0, -1), { ...last, count: last.count + 1 }];
      }
      return [...prev, { id: prev.length + 1, source, message, explanation, line, count: 1 }];
    });
  };

  const handleRun = () => {
    const res = runPython(code);
    setTerm({ res });
    if (!res.ok) {
      sfx("incorrect");
      pushErrorLog("run", res.error || "Terjadi error saat menjalankan kode.", res.explanation, res.errorLine);
    }
  };

  const handleSubmit = () => {
    const res = runPython(code);
    const verdict = spec.check(code, res);
    setTerm({ res, submitMsg: verdict });
    if (verdict.ok) {
      sfx("done");
      if (!saved.current) {
        saved.current = true;
        completeLesson(lesson.id, xp);
      }
      setPassed(true);
    } else {
      sfx("incorrect");
      setWrongTries((w) => w + 1);
      if (!res.ok) {
        pushErrorLog("submit", res.error || verdict.msg, res.explanation, res.errorLine);
      } else {
        pushErrorLog("submit", verdict.msg, undefined, res.errorLine);
      }
    }
  };

  if (passed) {
    const acc = Math.max(40, 100 - wrongTries * 15);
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
              {wrongTries === 0 && errorLogs.length === 0
                ? "Mantap! Kode berhasil lulus di percobaan pertama tanpa error."
                : `Selesai setelah ${wrongTries} percobaan salah. Bandingkan kodemu dengan solusi dan cek riwayat error di bawah.`}
            </p>
          </div>

          <div className="results">
            <div className="res acc">
              <Target s={30} />
              <b><CountUp to={acc} suffix="%" /></b>Akurasi
            </div>
            <div className={"res " + (wrongTries > 0 ? "bad" : "mute")}>
              <Close s={28} />
              <b><CountUp to={wrongTries} suffix="x" /></b>Percobaan salah
            </div>
            <div className={"res " + (errorLogs.length > 0 ? "xp" : "mute")}>
              <Alert s={28} />
              <b><CountUp to={errorLogs.length} /></b>Riwayat error
            </div>
          </div>

          <section className="rev-sec">
            <div className="rev-sec-head">
              <h2>Perbandingan Kode</h2>
            </div>

            <div className="lab-snippet-box">
              <div className="lab-snippet-bar">
                <span>Kode Kamu · script.py</span>
                <button type="button" className="chip" onClick={() => copyText(code, "rev-yours")}>
                  {copiedId === "rev-yours" ? "Disalin!" : "Salin"}
                </button>
              </div>
              <pre className="lab-snippet-pre mono">
                {code.split("\n").map((ln, i) => (
                  <div key={i}>{highlight(ln)}</div>
                ))}
              </pre>
            </div>

            {term && term.res.output.length > 0 && (
              <div className="lab-term">
                <div className="lab-term-head">&gt;_ Output Kodemu</div>
                <pre className="lab-term-body mono">{term.res.output.join("\n")}</pre>
              </div>
            )}

            <div className="lab-snippet-box">
              <div className="lab-snippet-bar">
                <span>Solusi Referensi</span>
                <button
                  type="button"
                  className="chip"
                  onClick={() => copyText(spec.solutionCode, "rev-sol")}
                >
                  {copiedId === "rev-sol" ? "Disalin!" : "Salin"}
                </button>
              </div>
              <pre className="lab-snippet-pre mono">
                {spec.solutionCode.split("\n").map((ln, i) => (
                  <div key={i}>{highlight(ln)}</div>
                ))}
              </pre>
            </div>
          </section>

          <section className="rev-sec">
            <div className="rev-sec-head">
              <h2>Riwayat Salah &amp; Error</h2>
              <span className={"rev-pill " + (wrongTries > 0 ? "bad" : "good")}>
                {wrongTries}x salah
              </span>
            </div>

            {errorLogs.length === 0 ? (
              <div className="rev-empty-ok">
                <Check s={20} />
                <span>Tidak ada error sebelumnya — kode langsung benar saat dijalankan.</span>
              </div>
            ) : (
              <div className="rev-err-list">
                {errorLogs.map((err, i) => (
                  <div key={err.id} className={"rev-err-item" + (err.source === "run" ? " run" : "")}>
                    <div className="rev-err-top">
                      <b>
                        {err.source === "submit" ? "Saat Kirim" : "Saat Jalankan"}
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

  const progress = passed ? 1 : subTab === "code" ? 0.55 : 0.25;

  return (
    <div className="lesson lab-lesson-split">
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
      </header>

      <section className="body ob-case-body">
        <div className="lab-mk-switch" role="tablist" aria-label="Tab Belajar dan Kode">
          <button
            role="tab"
            aria-selected={subTab === "learn"}
            className={"lab-mk-tab" + (subTab === "learn" ? " on" : "")}
            onClick={() => setSubTab("learn")}
          >
            Materi
          </button>
          <button
            role="tab"
            aria-selected={subTab === "code"}
            className={"lab-mk-tab" + (subTab === "code" ? " on" : "")}
            onClick={() => setSubTab("code")}
          >
            Kode
          </button>
        </div>

        <div className="lab-mk-workspace">
          <section className="widget lab-card lab-mk-panel" data-active={subTab === "learn"}>
            <div className="lab-mk-sec-head">
              <Book s={20} />
              <h2>{spec.title}</h2>
            </div>

            {spec.learnParas.map((p, i) => (
              <p key={i} className="lab-desc">
                {p}
              </p>
            ))}

            {spec.bullets && (
              <ul className="lab-bullets">
                {spec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            <div className="lab-snippet-box">
              <div className="lab-snippet-bar">
                <span>Contoh · python</span>
              </div>
              <pre className="lab-snippet-pre mono">
                {spec.exampleCode.split("\n").map((ln, i) => (
                  <div key={i}>{highlight(ln)}</div>
                ))}
              </pre>
            </div>

            <div className="lab-mission">
              <div className="lab-mission-head">
                <b>Misi</b>
              </div>
              <p className="lab-desc">{spec.missionText}</p>
              <p className="lab-desc">{spec.missionNote}</p>
            </div>

            <div className="lab-help-wrap">
              <span className="lab-tag">Bantuan &amp; Petunjuk</span>

              <div className={"lab-help-card" + (hintOpen ? " open" : "")}>
                <div className="lab-help-head">
                  <div className="lab-help-title">
                    <span className="lab-lock-icon">{hintOpen ? <Check s={18} /> : <Lock s={18} />}</span>
                    <b>Petunjuk</b>
                  </div>
                  <div className="lab-pips" aria-label={`${Math.min(wrongTries, 3)} dari 3 percobaan`}>
                    {[0, 1, 2].map((n) => (
                      <i key={n} className={wrongTries > n || hintOpen ? "on" : undefined} />
                    ))}
                  </div>
                </div>
                <small className="lab-help-sub">
                  {hintOpen
                    ? "Terbuka"
                    : `${Math.max(0, 3 - wrongTries)} percobaan salah lagi untuk membuka`}
                </small>
                {hintOpen && <p className="lab-help-body">{spec.hintText}</p>}
              </div>

              <div className={"lab-help-card" + (solOpen ? " open" : "")}>
                <div className="lab-help-head">
                  <div className="lab-help-title">
                    <span className="lab-lock-icon">{solOpen ? <Check s={18} /> : <Lock s={18} />}</span>
                    <b>Solusi</b>
                  </div>
                  <div className="lab-pips" aria-label={`${Math.min(wrongTries, 6)} dari 6 percobaan`}>
                    {[0, 1, 2, 3, 4, 5].map((n) => (
                      <i key={n} className={wrongTries > n || solOpen ? "on" : undefined} />
                    ))}
                  </div>
                </div>
                <small className="lab-help-sub">
                  {solOpen
                    ? "Terbuka"
                    : `${Math.max(0, 6 - wrongTries)} percobaan salah lagi untuk membuka`}
                </small>
                {solOpen && (
                  <pre className="lab-snippet-pre mono lab-sol-pre">
                    {spec.solutionCode.split("\n").map((ln, i) => (
                      <div key={i}>{highlight(ln)}</div>
                    ))}
                  </pre>
                )}
              </div>
            </div>
          </section>

          <div className="lab-stack lab-mk-panel" data-active={subTab === "code"}>
            <section className="widget lab-card">
              <div className="lab-filebar">
                <span className="lab-filetab">script.py</span>
                <div className="lab-actions-sm">
                  <button type="button" className="chip" onClick={() => copyText(code, "editor")}>
                    {copiedId === "editor" ? "Disalin!" : "Salin"}
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      setCode(spec.starter);
                      setTerm(null);
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>

              <CodeEditor
                value={code}
                onChange={setCode}
                onRun={handleRun}
                onCursorChange={setCursor}
                errorLine={term?.res.errorLine}
                rows={8}
              />

              <div className="lab-editor-meta">
                <span>
                  Baris {cursor.line}, Kol {cursor.col} · {lineCount} baris
                </span>
              </div>

              <div className="lab-mk-actions">
                <button type="button" className="btn blue" onClick={handleRun}>
                  ▶ JALANKAN
                </button>
                <button type="button" className="btn primary" onClick={handleSubmit}>
                  ✓ KIRIM
                </button>
              </div>
            </section>

            <section className={"widget lab-card lab-term-card" + (term?.submitMsg ? (term.submitMsg.ok ? " good" : " bad") : "")}>
              <div className="lab-term-head">&gt;_ Terminal</div>
              {!term ? (
                <div className="lab-term-empty">
                  <span className="mono">&gt;_</span>
                  <p>
                    Tekan <b>Jalankan</b> untuk melihat output programmu.
                  </p>
                </div>
              ) : (
                <>
                  {term.res.output.length || term.res.error ? (
                    <pre className={"lab-term-body mono" + (!term.res.ok ? " err" : "")}>
                      {term.res.output.length ? term.res.output.join("\n") : ""}
                      {term.res.error ? (term.res.output.length ? "\n" : "") + term.res.error : ""}
                    </pre>
                  ) : (
                    <p className="lab-term-hint">(tidak ada output)</p>
                  )}
                  {term.res.explanation && (
                    <div className="lab-explain">
                      <b>Penyebab Python berhenti:</b> {term.res.explanation}
                    </div>
                  )}
                  {term.submitMsg && (
                    <div className={"lab-verdict " + (term.submitMsg.ok ? "good" : "bad")}>
                      <b>{term.submitMsg.msg}</b>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>
        </div>
      </section>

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
