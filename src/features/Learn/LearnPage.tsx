import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { units } from "../../data/curriculum";
import { Arrow, Check, FastForward, Lock, ModuleIcon, Star, Trophy } from "../../components/Icons";
import { useStore } from "../../store/store";

type Css = React.CSSProperties & Record<string, string | number>;

function getTilePos(i: number, isExam?: boolean) {
  if (isExam || i === 9) {
    return { row: 4, col: 0, spanAll: true, dir: "exam" as const, popAlign: "pop-center" as const };
  }
  const row = Math.floor(i / 3);
  const posInRow = i % 3;
  const reverse = row % 2 === 1;
  const col = reverse ? 2 - posInRow : posInRow; // 0, 1, 2
  const isTurnDown = posInRow === 2;
  const dir = isTurnDown ? ("down" as const) : reverse ? ("left" as const) : ("right" as const);
  const popAlign = col === 0 ? ("pop-left" as const) : col === 2 ? ("pop-right" as const) : ("pop-center" as const);
  return { row: row + 1, col: col + 1, spanAll: false, dir, popAlign };
}

// Level pertama yang belum selesai adalah "current", setelahnya terkunci.
export default function Learn() {
  const { completed } = useStore();
  const nav = useNavigate();
  const [search] = useSearchParams();
  const focusId = search.get("focus");

  const order = units.flatMap((u) => u.lessons.map((l) => l.id));
  const currentId = order.find((id) => !completed.includes(id));
  const [open, setOpen] = useState<string | null>(null);
  const [unitIdx, setUnitIdx] = useState(() => {
    const targetId = focusId || currentId;
    return Math.max(0, units.findIndex((u) => u.lessons.some((l) => l.id === targetId)));
  });
  const [away, setAway] = useState<null | "above" | "below">(null);
  const unitRefs = useRef<(HTMLElement | null)[]>([]);
  const curRef = useRef<HTMLLIElement | null>(null);
  const lessonRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const scrolledFocusRef = useRef<string | null>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      let k = 0;
      unitRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= 175) k = i;
      });
      setUnitIdx(k);
      const r = curRef.current?.getBoundingClientRect();
      setAway(!r ? null : r.bottom < 150 ? "above" : r.top > innerHeight - 90 ? "below" : null);
    };
    const on = () => {
      raf = raf || requestAnimationFrame(tick);
    };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (focusId && lessonRefs.current[focusId]) {
      if (scrolledFocusRef.current === focusId) return;
      scrolledFocusRef.current = focusId;
      const targetEl = lessonRefs.current[focusId];
      const idx = units.findIndex((u) => u.lessons.some((l) => l.id === focusId));
      if (idx >= 0) setUnitIdx(idx);
      const raf = requestAnimationFrame(() => {
        targetEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return () => cancelAnimationFrame(raf);
    }
    if (!focusId && !scrolledFocusRef.current) {
      scrolledFocusRef.current = "__init__";
      curRef.current?.scrollIntoView({ block: "center" });
    }
  }, [focusId]);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!(e.target as HTMLElement).closest?.(".tile-cell")) setOpen(null);
    };
    const off = () => setOpen(null);
    addEventListener("pointerdown", close);
    addEventListener("wheel", off, { passive: true });
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("wheel", off);
    };
  }, [open]);

  const u = units[unitIdx];
  return (
    <>
      <div className="learn-sticky">
        <div className="pagehead learn-head">
          <h1>Belajar</h1>
        </div>
        <div className="unitbanner" style={{ "--hue": u.hue, "--shade": u.shade } as Css}>
          <div className="ub-text">
            <small>UNIT {unitIdx + 1}</small>
            <b>{u.title}</b>
          </div>
          <div className="ub-icon">
            <ModuleIcon id={u.id} s={32} />
          </div>
        </div>
      </div>

      <div className="path">
        {units.map((unit, ui) => {
          const prevUnit = ui > 0 ? units[ui - 1] : null;
          return (
            <section
              key={unit.id}
              ref={(el) => {
                unitRefs.current[ui] = el;
              }}
              className="unit"
              style={{ "--hue": unit.hue, "--shade": unit.shade } as Css}
            >
              {ui > 0 && (
                <div className="sbreak">
                  <span>
                    Unit {ui + 1} · {unit.title}
                  </span>
                </div>
              )}

              <ol className="tile-grid">
                {unit.lessons.map((l, i) => {
                  const done = completed.includes(l.id);
                  const cur = l.id === currentId;
                  const locked = !done && !cur;
                  const canJump = ui > 0 && i === 0 && locked && !!prevUnit;
                  const isOpen = open === l.id;
                  const jumpHref = prevUnit ? `/exam/${prevUnit.id}?jumpTo=${unit.id}` : "/";
                  const pos = getTilePos(i, l.isExam);

                  return (
                    <li
                      key={l.id}
                      ref={(el) => {
                        lessonRefs.current[l.id] = el;
                        if (cur) curRef.current = el;
                      }}
                      data-dir={pos.dir}
                      className={
                        "tile-cell" +
                        (pos.spanAll ? " exam-cell" : "") +
                        (done ? " lit" : "") +
                        (isOpen ? " open" : "")
                      }
                      style={
                        {
                          gridRow: pos.row,
                          gridColumn: pos.spanAll ? "1 / -1" : pos.col,
                          "--i": Math.min(ui * 3 + i, 12),
                        } as Css
                      }
                    >
                      {cur && (
                        <span className="tile-tip" aria-hidden>
                          MULAI
                        </span>
                      )}
                      {canJump && (
                        <button
                          type="button"
                          className="tile-tip jumptip"
                          onClick={() => nav(jumpHref)}
                        >
                          LOMPAT KE SINI?
                        </button>
                      )}

                      <button
                        type="button"
                        className={
                          "tile" +
                          (pos.spanAll ? " exam" : "") +
                          (done ? " done" : cur ? " cur" : canJump ? " jump" : " locked") +
                          (isOpen ? " pressed" : "")
                        }
                        aria-expanded={isOpen}
                        aria-label={
                          canJump
                            ? `Lompat ke ${unit.title} lewat ujian ${prevUnit.title}`
                            : `${l.title}${done ? ", selesai" : cur ? ", pelajaran saat ini" : ", terkunci"}`
                        }
                        onClick={() => setOpen(isOpen ? null : l.id)}
                      >
                        {done ? (
                          <Check s={28} />
                        ) : canJump ? (
                          <FastForward s={26} />
                        ) : locked ? (
                          <Lock s={24} />
                        ) : l.isExam ? (
                          <Trophy s={28} />
                        ) : (
                          <Star s={28} />
                        )}
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            className={"popover " + pos.popAlign + (locked && !canJump ? " locked" : "")}
                            role="dialog"
                            aria-label={l.title}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                          >
                            {canJump ? (
                              <>
                                <b>Lompat ke sini?</b>
                                <span>
                                  Lulus Ujian Unit {ui} untuk langsung menuju {unit.title}!
                                </span>
                                <button className="wide go" onClick={() => nav(jumpHref)}>
                                  LOMPAT KE SINI
                                </button>
                              </>
                            ) : (
                              <>
                                <b>{l.title}</b>
                                <span>
                                  {locked
                                    ? "Selesaikan semua level sebelumnya untuk membuka ini!"
                                    : l.isExam
                                    ? `Ujian Unit ${ui + 1} · Tes Berwaktu`
                                    : `Pelajaran ${i + 1} dari ${unit.lessons.length}`}
                                </span>
                                <button
                                  className={"wide " + (locked ? "off" : done ? "alt" : "go")}
                                  disabled={locked}
                                  onClick={() => nav(`/lesson/${l.id}`)}
                                >
                                  {locked
                                    ? "TERKUNCI"
                                    : l.isExam
                                    ? done
                                      ? "ULANGI UJIAN"
                                      : "MULAI UJIAN"
                                    : done
                                    ? "LATIHAN +5 XP"
                                    : "MULAI +15 XP"}
                                </button>
                              </>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
        {completed.length === order.length && (
          <p className="notice">
            Kamu sudah menyelesaikan semua materi kurikulum. Latih ulang level mana saja untuk tambahan XP.
          </p>
        )}
      </div>

      <button
        className={"scrollcur" + (away ? " show" : "")}
        aria-label="Gulir ke pelajaran saat ini"
        tabIndex={away ? 0 : -1}
        onClick={() => curRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
      >
        <Arrow up={away === "above"} />
      </button>
    </>
  );
}
