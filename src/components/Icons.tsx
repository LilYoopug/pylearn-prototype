import heart from "../assets/heart.svg";
import bolt from "../assets/bolt.svg";
import target from "../assets/target.svg";
// Art from the pre-overhaul ludolang assets (heart, streak flame, XP bolt, accuracy target).
const img = (src: string) => ({ s = 26, dim = false }: { s?: number; dim?: boolean }) =>
  <img src={src} width={s} height={s} alt="" className={dim ? "dim" : undefined} />;
export const Heart = img(heart), Bolt = img(bolt), Target = img(target);
// The original flame asset has a flat, clipped left edge, so this is redrawn in the same two oranges.
export const Flame = ({ s = 26 }: { s?: number; dim?: boolean }) => <svg width={s} height={s} viewBox="2 1.5 28 28" aria-hidden><path d="M16 2.5c.4 4.6 8.8 8.4 8.8 16.4 0 5-3.9 9.1-8.8 9.1s-8.8-4.1-8.8-9.1c0-3.8 1.9-6.3 3.5-8 .5 1.9 1.4 3.2 2.6 3.7C13 10.4 13.8 6 16 2.5z" fill="#ff9600" /><path d="M16 15.2c1.6 1.9 4.3 4.3 4.3 6.9 0 2.3-1.9 4.1-4.3 4.1s-4.3-1.8-4.3-4.1c0-2.6 2.7-5 4.3-6.9z" fill="#ffc800" /></svg>;

const svg = (d: React.ReactNode) => ({ s = 30 }: { s?: number }) =>
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>;
export const Check = svg(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const Lock = svg(<><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor" /><path d="M8 11V8a4 4 0 018 0v3" /></>);
export const Play = svg(<path d="M8 5.5v13l11-6.5z" fill="currentColor" />);
export const Close = svg(<path d="M6 6l12 12M18 6L6 18" />);
export const Alert = svg(<><circle cx="12" cy="12" r="9" /><path d="M12 8.2v4.3M12 16.2h.01" /></>);
export const CodeTag = svg(<><path d="M8.5 8l-4 4 4 4M15.5 8l4 4-4 4" /></>);
export const Speaker = ({ off = false }: { off?: boolean }) => svg(<><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />{off ? <path d="M16 9l5 6M21 9l-5 6" /> : <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" />}</>)({ s: 22 });

const fill = (d: React.ReactNode, vb = "0 0 32 32") => ({ s = 32 }: { s?: number }) =>
  <svg width={s} height={s} viewBox={vb} fill="none" aria-hidden>{d}</svg>;
export const Gem = fill(<><path d="M9 6h14l6 7-13 14L3 13z" fill="#4bb0f6" /><path d="M3 13h26L16 27z" fill="#2f8fd6" /><path d="M9 6l-2 7h6zM23 6l2 7h-6z" fill="#8fd2ff" /></>);
export const Star = fill(<path d="M16 3l3.6 7.6 8.4 1-6.2 5.8 1.7 8.3L16 21.5 8.5 25.7l1.7-8.3L4 11.6l8.4-1z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />);
export const Trophy = fill(<><path d="M9 4h14v8a7 7 0 01-14 0z" fill="currentColor" /><path d="M9 7H4c0 5 2 7 5 7M23 7h5c0 5-2 7-5 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /><path d="M16 19v5M10 28h12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></>);
export const Book = fill(<path d="M5 6c4-1.5 8-1 11 1.5C19 5 23 4.5 27 6v19c-4-1.5-8-1-11 1.5C13 24 9 23.5 5 25z" fill="currentColor" opacity=".9" />);
export const FastForward = fill(<><path d="M5 7.5v17L16.5 16zM16.5 7.5v17L28 16z" fill="currentColor" /></>);
export const Arrow = ({ up = false, s = 26 }: { up?: boolean; s?: number }) =>
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ transform: up ? "rotate(180deg)" : undefined }}><path d="M12 4v15M5.5 12.5L12 19l6.5-6.5" /></svg>;
export const NavHome = fill(<path d="M16 3.5L3.6 14.3a1.6 1.6 0 001 2.8H6V25a3 3 0 003 3h4.5v-7h5v7H23a3 3 0 003-3v-7.9h1.4a1.6 1.6 0 001-2.8z" fill="currentColor" />);
export const NavSettings = ({ s = 32 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.01a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.01a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

const modSvg = (d: React.ReactNode) => ({ s = 32 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

export const ModBasics = modSvg(
  <>
    <rect x="4" y="6" width="24" height="20" rx="4.5" />
    <path d="M9.5 13l4 3-4 3M16.5 19h5.5" />
  </>
);

export const ModBranch = modSvg(
  <>
    <path d="M16 25.5v-10" strokeWidth="3.2" />
    <path d="M16 15.5L7 6.5" strokeWidth="3.2" />
    <path d="M7 12.5v-6h6" strokeWidth="3.2" />
    <path d="M16 15.5L25 6.5" strokeWidth="3.2" />
    <path d="M25 12.5v-6h-6" strokeWidth="3.2" />
  </>
);

export const ModList = modSvg(
  <>
    <circle cx="7.5" cy="9" r="2.2" fill="currentColor" stroke="none" />
    <circle cx="7.5" cy="16" r="2.2" fill="currentColor" stroke="none" />
    <circle cx="7.5" cy="23" r="2.2" fill="currentColor" stroke="none" />
    <path d="M13 9h12.5M13 16h12.5M13 23h12.5" strokeWidth="3.2" />
  </>
);

export const ModLoop = modSvg(
  <>
    <path d="M7.2 14.2A8.8 8.8 0 0123.3 10.2" strokeWidth="3.1" />
    <path d="M24 6.3v4.4h-4.4" strokeWidth="3.1" />
    <path d="M24.8 17.8A8.8 8.8 0 018.7 21.8" strokeWidth="3.1" />
    <path d="M8 25.7v-4.4h4.4" strokeWidth="3.1" />
  </>
);

export const ModFunc = modSvg(
  <path d="M7.2 10.5h3.6a3.3 3.3 0 114.8 0h3.6a2.5 2.5 0 012.5 2.5v3.1a3.3 3.3 0 110 4.8V24a2.5 2.5 0 01-2.5 2.5h-12a2.5 2.5 0 01-2.5-2.5V13a2.5 2.5 0 012.5-2.5z" />
);

export const ModString = modSvg(
  <>
    <rect x="4.5" y="7.5" width="9" height="9" rx="2.5" />
    <path d="M13.5 13.5v4c0 3.6-2.2 5.8-6 6.8" />
    <rect x="18.5" y="7.5" width="9" height="9" rx="2.5" />
    <path d="M27.5 13.5v4c0 3.6-2.2 5.8-6 6.8" />
  </>
);

export const ModDict = modSvg(
  <>
    <ellipse cx="16" cy="8.5" rx="9.5" ry="3.6" />
    <path d="M6.5 8.5v15c0 2 4.3 3.6 9.5 3.6s9.5-1.6 9.5-3.6v-15" />
    <path d="M6.5 16c0 2 4.3 3.6 9.5 3.6s9.5-1.6 9.5-3.6" />
  </>
);

const MODULE_ICONS: Record<string, ({ s }: { s?: number }) => React.JSX.Element> = {
  u1: ModBasics,
  u2: ModBranch,
  u3: ModList,
  u4: ModLoop,
  u5: ModFunc,
  u6: ModString,
  u7: ModDict,
};

export const ModuleIcon = ({ id, s = 32 }: { id: string; s?: number }) => {
  const Icon = MODULE_ICONS[id] ?? Book;
  return <Icon s={s} />;
};


