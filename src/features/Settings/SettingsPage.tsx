import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "../../components/Icons";
import { ACCENTS, resetProgress, setAccent, setName, setTheme, useStore } from "../../store/store";

export default function SettingsPage() {
  const s = useStore();
  const nav = useNavigate();
  const [nameInput, setNameInput] = useState(s.name);
  const [savedMsg, setSavedMsg] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const trimmed = nameInput.trim();
  const nameChanged = trimmed.length > 0 && trimmed !== s.name;

  const saveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmed) return;
    setName(trimmed);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 1800);
  };

  return (
    <>
      <div className="pagehead">
        <h1>Pengaturan</h1>
      </div>

      <div className="padded settings-wrap">
        <form className="widget settings-card" onSubmit={saveName}>
          <div className="settings-head">
            <h2>Nama</h2>
            {savedMsg && <span className="settings-saved">Tersimpan</span>}
          </div>
          <div className="settings-name-row">
            <input
              className="ob-input"
              type="text"
              maxLength={24}
              value={nameInput}
              placeholder="Nama panggilanmu"
              onChange={(e) => {
                setNameInput(e.target.value);
                if (savedMsg) setSavedMsg(false);
              }}
            />
            <button
              type="submit"
              className="btn primary settings-save-btn"
              disabled={!nameChanged}
            >
              SIMPAN
            </button>
          </div>
        </form>

        <section className="widget settings-card">
          <h2>Tema</h2>
          <div className="settings-seg" role="radiogroup" aria-label="Tema">
            <button
              type="button"
              role="radio"
              aria-checked={s.theme === "dark"}
              className={"settings-choice" + (s.theme === "dark" ? " on" : "")}
              onClick={() => setTheme("dark")}
            >
              Gelap
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={s.theme === "light"}
              className={"settings-choice" + (s.theme === "light" ? " on" : "")}
              onClick={() => setTheme("light")}
            >
              Terang
            </button>
          </div>
        </section>

        <section className="widget settings-card">
          <h2>Aksen</h2>
          <div className="settings-accents" role="radiogroup" aria-label="Warna aksen">
            {ACCENTS.map((a) => {
              const active = s.accent === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={a.label}
                  title={a.label}
                  className={"settings-swatch-btn" + (active ? " on" : "")}
                  style={
                    {
                      "--swatch": a.hex,
                      "--swatch-d": a.dark,
                    } as React.CSSProperties
                  }
                  onClick={() => setAccent(a.id)}
                >
                  {active && <Check s={22} />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="widget settings-card">
          <h2>Progres</h2>
          <button
            type="button"
            className="wide out settings-reset-btn"
            onClick={() => setConfirmReset(true)}
          >
            RESET PROGRES
          </button>
        </section>
      </div>

      {confirmReset && (
        <div
          className="scrim"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
          onClick={() => setConfirmReset(false)}
        >
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <h2 id="reset-title">Reset semua progres?</h2>
            <p className="lab-desc">
              Ini akan menghapus semua level yang sudah selesai, XP, dan mengembalikanmu ke awal.
            </p>
            <button
              type="button"
              className="btn danger"
              onClick={() => {
                setConfirmReset(false);
                resetProgress();
                nav("/", { replace: true });
              }}
            >
              YA, RESET
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => setConfirmReset(false)}
            >
              BATAL
            </button>
          </div>
        </div>
      )}
    </>
  );
}
