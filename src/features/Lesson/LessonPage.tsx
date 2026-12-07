import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { CLASSIC_SLIDES } from "../../data/classicLessons";
import { allLessons, units } from "../../data/curriculum";
import { STUDIO_LESSONS } from "../../data/studioLessons";
import { answerText, useLessonFlow } from "../../hooks/useLessonFlow";
import { completeLesson, useStore } from "../../store/store";
import { Alert, Check, Close, Speaker, Heart, Target, Trophy } from "../../components/Icons";
import { Burst, CountUp, bottomUp, isMuted, sfx, toggleMute } from "../../fx/fx";
import ClassicLessonPage from "./ClassicLessonPage";
import ExerciseView from "./Exercise";
import MateriKodeLessonPage from "./MateriKodeLessonPage";
import ModuleExamPage from "./ModuleExamPage";

export default function LessonPage() {
  const { id } = useParams();
  const lesson = allLessons.find((l) => l.id === id);
  if (!lesson) return <div className="center"><p>Pelajaran tidak ditemukan.</p></div>;
  if (lesson.isExam) {
    const unit = units.find((u) => u.lessons.some((l) => l.id === lesson.id));
    return <ModuleExamPage unitIdProp={unit?.id} />;
  }
  const classicSlides = CLASSIC_SLIDES[lesson.id];
  if (classicSlides) {
    return <ClassicLessonPage key={lesson.id} lesson={lesson} slides={classicSlides} />;
  }
  const studioSpec = STUDIO_LESSONS[lesson.id];
  if (studioSpec) {
    return <MateriKodeLessonPage key={lesson.id} lesson={lesson} spec={studioSpec} />;
  }
  return <Session key={lesson.id} lesson={lesson} />;
}

function Session({ lesson }: { lesson: (typeof allLessons)[number] }) {
  const nav = useNavigate();
  const f = useLessonFlow(lesson);
  const store = useStore();
  const [confirmExit, setConfirmExit] = useState(false);
  const saved = useRef(false);
  const replay = useRef(store.completed.includes(lesson.id));
  const curLessonIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = curLessonIdx >= 0 ? allLessons[curLessonIdx + 1] : undefined;
  const xp = replay.current ? 5 : Math.max(5, 15 - f.mistakes * 3);
  const [muted, setMuted] = useState(isMuted());
  const heard = useRef<string>("");
  const [logs, setLogs] = useState<{ prompt: string; userAnswer: string; correctAnswer: string; ok: boolean }[]>([]);
  const lastRecordedRef = useRef<string>("");

  useEffect(() => {
    if (f.verdict !== null && f.current) {
      const key = `${f.progress}-${f.hearts}-${f.verdict}-${f.mistakes}`;
      if (lastRecordedRef.current !== key) {
        lastRecordedRef.current = key;
        const userAns = Array.isArray(f.value) ? f.value.join(" ") : String(f.value ?? "");
        setLogs((prev) => [
          ...prev,
          {
            prompt: f.current.prompt,
            userAnswer: userAns,
            correctAnswer: answerText(f.current),
            ok: Boolean(f.verdict),
          },
        ]);
      }
    }
  }, [f.verdict, f.current, f.value, f.progress, f.hearts, f.mistakes]);

  useEffect(() => {
    if (f.done && !saved.current) { saved.current = true; completeLesson(lesson.id, xp); }
  }, [f.done, lesson.id, xp]);

  useEffect(() => {
    const k = f.done ? "done" : f.verdict === null ? "" : f.verdict ? "correct" : "incorrect";
    if (k && heard.current !== k + f.progress + f.hearts) { heard.current = k + f.progress + f.hearts; sfx(k as "done" | "correct" | "incorrect"); }
  }, [f.verdict, f.done, f.progress, f.hearts]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Enter" && !f.done && !f.failed) (f.verdict === null ? f.check : f.next)(); };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  if (f.failed) return (
    <div className="center end"><div className="big"><Heart s={96} dim /></div><h1>Nyawa habis</h1>
      <p>Kesalahan itu wajar. Pelajari lagi soal yang terlewat, lalu coba ulang level ini.</p>
      <button className="btn primary" onClick={() => nav(0)}>Coba lagi</button>
      <button className="btn ghost" onClick={() => nav("/")}>Kembali ke jalur</button></div>);

  if (f.done) {
    const rightCount = logs.filter((l) => l.ok).length;
    return (
      <MotionConfig reducedMotion="user">
        <div className="rev-page">
          <div className="rev-head">
            <div className="rev-hero-ic"><Trophy s={64} /></div>
            <h1>{lesson.title} selesai</h1>
            <p className="rev-sub">
              {f.mistakes === 0
                ? "Semua soal terjawab dengan benar!"
                : `Selesai dengan ${f.mistakes} percobaan salah. Cek ringkasan jawaban di bawah.`}
            </p>
          </div>
          <div className="results">
            <div className="res acc"><Target s={30} /><b><CountUp to={f.accuracy} suffix="%" /></b>Akurasi</div>
            <div className="res blue"><Check s={28} /><b>{rightCount}/{logs.length || lesson.exercises.length}</b>Benar</div>
            <div className={"res " + (f.mistakes > 0 ? "bad" : "mute")}><Close s={28} /><b><CountUp to={f.mistakes} /></b>Percobaan salah</div>
          </div>
          {logs.length > 0 && (
            <section className="rev-sec">
              <div className="rev-sec-head"><h2>Review Hasil Jawaban</h2></div>
              <div className="rev-list">
                {logs.map((item, idx) => (
                  <article key={idx} className={"rev-card " + (item.ok ? "good" : "bad")}>
                    <div className="rev-card-top">
                      <span className="rev-q">{idx + 1}. {item.prompt}</span>
                      <span className={"rev-pill " + (item.ok ? "good" : "bad")}>{item.ok ? "Benar" : "Salah"}</span>
                    </div>
                    <div className="rev-rows">
                      <div className={"rev-row" + (item.ok ? "" : " bad")}>
                        <small>Jawaban kamu</small>
                        <span className="rev-val">{item.userAnswer}</span>
                      </div>
                      {!item.ok && (
                        <div className="rev-row good">
                          <small>Jawaban yang benar</small>
                          <span className="rev-val">{item.correctAnswer}</span>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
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

  return (
    <div className="lesson">
      <header className="lhead">
        <button className="x" aria-label="Keluar dari pelajaran" onClick={() => setConfirmExit(true)}><Close s={22} /></button>
        <div className="bar" role="progressbar" aria-valuenow={Math.round(f.progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${Math.max(f.progress * 100, 4)}%` }} />
        </div>
        <button className="x snd" aria-label={muted ? "Nyalakan suara" : "Matikan suara"} onClick={() => setMuted(toggleMute())}><Speaker off={muted} /></button>
        <span className="hearts" aria-label={`Sisa ${f.hearts} nyawa`}><span key={f.hearts} className="heartpop"><Heart s={28} /></span>{f.hearts}</span>
      </header>
      <section className="body" key={lesson.exercises.indexOf(f.current) + "-" + f.hearts + f.progress}>
        <ExerciseView ex={f.current} value={f.value} onChange={f.setValue} locked={f.verdict !== null} verdict={f.verdict} />
      </section>
      <footer className={"foot " + (f.verdict === null ? "" : f.verdict ? "good" : "bad")} aria-live="polite">
        <MotionConfig reducedMotion="user"><motion.div className="inner" key={f.verdict === null ? "idle" : f.verdict ? "ok" : "bad"} variants={bottomUp} initial={f.verdict === null ? false : "initial"} animate="animate">
          {f.verdict && <Burst name="sparkle" size={150} className="sparklefx" />}
          {f.verdict !== null && (
            <div className="fb">{f.verdict ? <strong>Benar!</strong> : <><strong>Kurang tepat</strong><span>Jawaban: {f.current.type === "choice" ? <b>{answerText(f.current)}</b> : <code>{answerText(f.current)}</code>}</span></>}</div>
          )}
          {f.verdict === null
            ? <button className="btn primary" disabled={f.value === null || (Array.isArray(f.value) && !f.value.length)} onClick={f.check}>Periksa</button>
            : <button className={"btn " + (f.verdict ? "primary" : "danger")} onClick={f.next} autoFocus>Lanjut</button>}
        </motion.div></MotionConfig>
      </footer>
      {confirmExit && (
        <div className="scrim" role="dialog" aria-modal="true" aria-label="Keluar dari pelajaran?">
          <div className="sheet"><div className="rev-hero-ic gold"><Alert s={56} /></div>
            <h2>Tunggu! Progres pelajaran ini akan hilang jika kamu keluar sekarang</h2>
            <button className="btn blue" onClick={() => setConfirmExit(false)} autoFocus>LANJUT BELAJAR</button>
            <button className="btn ghost red" onClick={() => nav("/")}>AKHIRI PELAJARAN</button></div>
        </div>)}
    </div>
  );
}
