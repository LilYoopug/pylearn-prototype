import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Arrow, Check, Lock, ModuleIcon, Star, Trophy } from "../../components/Icons";
import { units } from "../../data/curriculum";
import { useStore } from "../../store/store";
import { MATERI_CONTENT } from "./materiData";

export default function MateriPage() {
  const { completed } = useStore();
  const nav = useNavigate();

  const order = units.flatMap((u) => u.lessons.map((l) => l.id));
  const currentId = order.find((id) => !completed.includes(id));
  const defaultOpen = currentId ?? order[order.length - 1] ?? null;

  const [openId, setOpenId] = useState<string | null>(defaultOpen);

  return (
    <>
      <div className="pagehead">
        <h1>Materi</h1>
      </div>

      <div className="padded mat-wrap">
        {units.map((unit, ui) => {
          return (
            <section
              key={unit.id}
              className="mat-unit"
              style={{ "--hue": unit.hue, "--shade": unit.shade } as React.CSSProperties}
            >
              <div className="mat-unit-head">
                <div className="ub-text">
                  <small>UNIT {ui + 1}</small>
                  <b>{unit.title}</b>
                </div>
                <div className="ub-icon">
                  <ModuleIcon id={unit.id} s={32} />
                </div>
              </div>

              <div className="mat-topics">
                {unit.lessons.map((lesson, li) => {
                  const done = completed.includes(lesson.id);
                  const cur = lesson.id === currentId;
                  const unlocked = done || cur;
                  const isOpen = unlocked && openId === lesson.id;
                  const info = MATERI_CONTENT[lesson.id];

                  return (
                    <div
                      key={lesson.id}
                      className={
                        "mat-topic" +
                        (unlocked ? "" : " locked") +
                        (isOpen ? " open" : "")
                      }
                    >
                      <button
                        type="button"
                        className="mat-topic-btn"
                        disabled={!unlocked}
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : lesson.id)}
                      >
                        <span
                          className={
                            "mat-topic-ic" +
                            (done ? " done" : cur ? " cur" : " lock")
                          }
                        >
                          {done ? (
                            <Check s={22} />
                          ) : !unlocked ? (
                            <Lock s={20} />
                          ) : lesson.isExam ? (
                            <Trophy s={20} />
                          ) : (
                            <Star s={22} />
                          )}
                        </span>
                        <div className="mat-topic-info">
                          <b>
                            {ui + 1}.{li + 1} {lesson.title}
                          </b>
                          <small>
                            {done
                              ? `Selesai · ${info?.sections.length ?? 0} bagian`
                              : cur
                              ? `Level saat ini · ${info?.sections.length ?? 0} bagian`
                              : "Terkunci · Capai level ini untuk membuka"}
                          </small>
                        </div>
                        {unlocked && (
                          <span className="mat-chev" aria-hidden>
                            <Arrow up={isOpen} s={18} />
                          </span>
                        )}
                      </button>

                      {isOpen && info && (
                        <div className="mat-synopsis">
                          <p className="lab-desc">{info.synopsis}</p>
                          <div className="mat-tags">
                            {info.tags.map((tag) => (
                              <span key={tag} className="mat-tag-pill">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="mat-syn-actions">
                            <button
                              type="button"
                              className="btn primary"
                              onClick={() => nav(`/materi/${lesson.id}`)}
                            >
                              BUKA MATERI
                            </button>
                            <button
                              type="button"
                              className="btn sec mat-syn-sec"
                              onClick={() => nav(`/lesson/${lesson.id}`)}
                            >
                              {done ? "LATIHAN" : "MULAI KUIS"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
