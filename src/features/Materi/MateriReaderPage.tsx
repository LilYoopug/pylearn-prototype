import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Code from "../../components/Code";
import { Arrow, Lock, ModuleIcon, Play } from "../../components/Icons";
import { units } from "../../data/curriculum";
import { useStore } from "../../store/store";
import CodeEditor from "../../components/CodeEditor";
import { runPython } from "../../lib/pythonRunner";
import { MATERI_CONTENT } from "./materiData";

export default function MateriReaderPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { completed } = useStore();

  const flat = units.flatMap((u, ui) =>
    u.lessons.map((l, li) => ({ unit: u, ui, lesson: l, li }))
  );
  const idx = flat.findIndex((item) => item.lesson.id === id);
  const entry = flat[idx];

  const order = flat.map((item) => item.lesson.id);
  const currentId = order.find((lid) => !completed.includes(lid));

  const done = entry ? completed.includes(entry.lesson.id) : false;
  const cur = entry ? entry.lesson.id === currentId : false;
  const unlocked = done || cur;
  const content = entry ? MATERI_CONTENT[entry.lesson.id] : undefined;

  const [playCode, setPlayCode] = useState(content?.playground ?? "");
  const [playOut, setPlayOut] = useState<{ ok: boolean; text: string; empty?: boolean } | null>(null);
  const [secOuts, setSecOuts] = useState<Record<number, { ok: boolean; text: string; empty?: boolean }>>({});

  useEffect(() => {
    setPlayCode(content?.playground ?? "");
    setPlayOut(null);
    setSecOuts({});
    scrollTo(0, 0);
  }, [id, content?.playground]);

  if (!entry || !content) {
    return (
      <div className="center">
        <h1>Topik tidak ditemukan</h1>
        <p>Kembali ke Materi untuk memilih modul yang tersedia.</p>
        <button className="btn primary" onClick={() => nav("/materi")}>
          KEMBALI KE MATERI
        </button>
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="center">
        <div className="mat-locked-hero">
          <Lock s={56} />
        </div>
        <h1>Topik Terkunci</h1>
        <p>
          Selesaikan level sebelumnya untuk membuka <b>{entry.lesson.title}</b>.
        </p>
        <button className="btn primary" onClick={() => nav("/materi")}>
          KEMBALI KE MATERI
        </button>
      </div>
    );
  }

  const prevEntry = idx > 0 ? flat[idx - 1] : null;
  const nextEntry = idx < flat.length - 1 ? flat[idx + 1] : null;
  const nextUnlocked = nextEntry
    ? completed.includes(nextEntry.lesson.id) || nextEntry.lesson.id === currentId
    : false;

  const runSection = (si: number, code: string) => {
    const res = runPython(code);
    const out = res.ok ? res.output.join("\n") : res.error || "Terjadi kesalahan";
    setSecOuts((prev) => ({
      ...prev,
      [si]: { ok: res.ok, text: out || "(tidak ada output)", empty: res.ok && !out },
    }));
  };

  const runPlayground = () => {
    const res = runPython(playCode);
    const out = res.ok ? res.output.join("\n") : res.error || "Terjadi kesalahan";
    setPlayOut({
      ok: res.ok,
      text: out || "(tidak ada output)",
      empty: res.ok && !out,
    });
  };

  return (
    <div
      className="mat-reader"
      style={{ "--hue": entry.unit.hue, "--shade": entry.unit.shade } as React.CSSProperties}
    >
      <header className="mat-reader-head">
        <button
          type="button"
          className="back mat-back-btn"
          aria-label="Kembali ke Materi"
          onClick={() => nav("/materi")}
        >
          <span style={{ display: "inline-flex", transform: "rotate(90deg)" }}>
            <Arrow s={20} />
          </span>
        </button>

        <div className="mat-reader-crumb">
          <small>
            UNIT {entry.ui + 1} · {entry.ui + 1}.{entry.li + 1}
          </small>
          <b>{entry.lesson.title}</b>
        </div>
      </header>

      <main className="mat-reader-body">
        {/* Hero Intro */}
        <section className="mat-hero">
          <div className="mat-hero-badge">
            <ModuleIcon id={entry.unit.id} s={20} />
            <span>
              Unit {entry.ui + 1}: {entry.unit.title}
            </span>
          </div>
          <h1>{entry.lesson.title}</h1>
          <p className="mat-hero-lead">{content.synopsis}</p>
          <div className="mat-tags">
            {content.tags.map((tag) => (
              <span key={tag} className="mat-tag-pill">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Full Study Sections */}
        {content.sections.map((sec, si) => {
          const secOut = secOuts[si];
          return (
            <section key={sec.title} className="widget mat-sec">
              <h2>{sec.title}</h2>
              <p className="mat-sec-body">{sec.body}</p>

              {sec.items && (
                <div className="mat-ref-grid">
                  {sec.items.map((item) => (
                    <div key={item.label} className="mat-ref-card">
                      <div className="mat-ref-top">
                        <code className="mat-ref-name mono">{item.label}</code>
                        <span className="mat-ref-ex">{item.example}</span>
                      </div>
                      <p>{item.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {sec.code && (
                <div className="mat-sec-code">
                  <Code code={sec.code} />
                  <div className="lab-study-run">
                    <button
                      type="button"
                      className="chip"
                      onClick={() => runSection(si, sec.code!)}
                    >
                      <Play s={14} /> Jalankan Contoh
                    </button>
                    {secOut && (
                      <div className={"lab-term" + (secOut.ok ? "" : " err")}>
                        <div className="lab-term-head">&gt;_ Output</div>
                        {secOut.empty ? (
                          <p className="lab-term-hint">{secOut.text}</p>
                        ) : (
                          <pre className="lab-term-body mono">{secOut.text}</pre>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {sec.pitfall && (
                <div className="mat-pitfall">
                  <b>Perhatian:</b> {sec.pitfall}
                </div>
              )}
            </section>
          );
        })}

        {/* Interactive Playground */}
        <section className="widget mat-sec">
          <div className="mat-ex-head">
            <div>
              <small className="lab-tag blue">Sandbox Praktik</small>
              <h2>Coba Sendiri</h2>
            </div>
            <button
              type="button"
              className="chip"
              onClick={() => {
                setPlayCode(content.playground);
                setPlayOut(null);
              }}
            >
              Reset
            </button>
          </div>
          <p className="mat-sec-body">
            Ubah kode di bawah dan jalankan untuk melihat cara kerja <b>{entry.lesson.title}</b> secara langsung.
          </p>
          <CodeEditor
            value={playCode}
            onChange={setPlayCode}
            onRun={runPlayground}
            rows={5}
            label={`Sandbox ${entry.lesson.title}`}
          />
          <div className="lab-toolbar">
            <button type="button" className="btn primary" onClick={runPlayground}>
              ▶ JALANKAN KODE
            </button>
          </div>
          {playOut && (
            <div className={"lab-term" + (playOut.ok ? "" : " err")}>
              <div className="lab-term-head">&gt;_ Output</div>
              {playOut.empty ? (
                <p className="lab-term-hint">{playOut.text}</p>
              ) : (
                <pre className="lab-term-body mono">{playOut.text}</pre>
              )}
            </div>
          )}
        </section>

        {/* Bottom Topic Navigation */}
        <footer className="mat-reader-foot">
          <button
            type="button"
            className="mat-foot-btn sec"
            onClick={() => nav(prevEntry ? `/materi/${prevEntry.lesson.id}` : "/materi")}
          >
            Sebelumnya
          </button>

          <button
            type="button"
            className="mat-foot-btn pri"
            onClick={() => nav(`/lesson/${entry.lesson.id}`)}
          >
            {done ? "Latihan" : "Mulai Kuis"}
          </button>

          <button
            type="button"
            className="mat-foot-btn sec"
            disabled={!nextEntry || !nextUnlocked}
            onClick={() => nextEntry && nav(`/materi/${nextEntry.lesson.id}`)}
          >
            {!nextEntry ? (
              "Selesai"
            ) : !nextUnlocked ? (
              <>
                <Lock s={14} />
                <span>Berikutnya</span>
              </>
            ) : (
              "Berikutnya"
            )}
          </button>
        </footer>
      </main>
    </div>
  );
}
