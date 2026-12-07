import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Arrow } from "../../components/Icons";
import { completeOnboarding, useStore } from "../../store/store";

type TierId = "beginner" | "advanced" | "expert";

const TIERS: {
  id: TierId;
  title: string;
  subtitle: string;
  focusLessonId: string;
}[] = [
  {
    id: "beginner",
    title: "Pemula",
    subtitle: "Baru mengenal Python atau ingin mulai dari awal.",
    focusLessonId: "u1l1",
  },
  {
    id: "advanced",
    title: "Menengah",
    subtitle: "Sudah terbiasa dengan print(), variabel, dan tipe data.",
    focusLessonId: "u2l1",
  },
  {
    id: "expert",
    title: "Mahir",
    subtitle: "Menguasai variabel, tipe data, perbandingan, dan percabangan if / else.",
    focusLessonId: "u3l1",
  },
];

export default function OnboardingPage() {
  const nav = useNavigate();
  const { name } = useStore();
  const [stage, setStage] = useState<"nickname" | "tier">("nickname");
  const [nickname, setNickname] = useState(name);

  const cleanName = nickname.trim();

  const pickTier = (focusLessonId: string) => {
    completeOnboarding(cleanName || "Pelajar");
    nav(`/?focus=${focusLessonId}`, { replace: true });
  };

  if (stage === "nickname") {
    return (
      <div className="lesson">
        <header className="lhead">
          <div className="bar">
            <i style={{ width: "50%" }} />
          </div>
        </header>

        <section className="body ob-body">
          <h1 className="prompt">Siapa nama panggilanmu?</h1>
          <p className="lab-desc">Pilih nama panggilan untuk perjalanan belajar Python-mu.</p>

          <input
            className="ob-input"
            type="text"
            maxLength={24}
            placeholder="Masukkan nama panggilan..."
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && cleanName.length > 0) setStage("tier");
            }}
            autoFocus
          />
        </section>

        <footer className="foot">
          <div className="inner">
            <button
              className="btn primary"
              disabled={cleanName.length === 0}
              onClick={() => setStage("tier")}
            >
              LANJUT
            </button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="lesson">
      <header className="lhead">
        <button
          className="x ob-back-icon"
          aria-label="Kembali"
          onClick={() => setStage("nickname")}
        >
          <span style={{ display: "inline-flex", transform: "rotate(90deg)" }}>
            <Arrow s={22} />
          </span>
        </button>
        <div className="bar">
          <i style={{ width: "100%" }} />
        </div>
      </header>

      <section className="body ob-body">
        <h1 className="prompt">Sejauh mana level Python-mu?</h1>
        <p className="lab-desc">Pilih tingkat pemahamanmu saat ini untuk langsung menuju level tersebut.</p>

        <div className="ob-tier-list">
          {TIERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ob-tier-card"
              onClick={() => pickTier(item.focusLessonId)}
            >
              <div className="ob-tier-top">
                <b>{item.title}</b>
              </div>
              <p>{item.subtitle}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
