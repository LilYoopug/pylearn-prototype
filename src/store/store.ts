import { useSyncExternalStore } from "react";

export type ThemeMode = "dark" | "light";
export type AccentId =
  | "red"
  | "orange"
  | "amber"
  | "green"
  | "teal"
  | "blue"
  | "indigo"
  | "purple"
  | "pink"
  | "rose";

export const ACCENTS: {
  id: AccentId;
  label: string;
  hex: string;
  dark: string;
  tint: string;
  tintLight: string;
}[] = [
  { id: "red", label: "Merah", hex: "#ff4c4b", dark: "#c43a39", tint: "#3b1f20", tintLight: "#fde8e8" },
  { id: "orange", label: "Oranye", hex: "#f5a632", dark: "#cc831a", tint: "#362712", tintLight: "#fef2df" },
  { id: "amber", label: "Kuning", hex: "#e09b00", dark: "#b37800", tint: "#33290e", tintLight: "#fef6d6" },
  { id: "green", label: "Hijau", hex: "#58cc04", dark: "#4ba600", tint: "#1d3a14", tintLight: "#e7f9d9" },
  { id: "teal", label: "Toska", hex: "#14b8a6", dark: "#0f8f80", tint: "#133330", tintLight: "#e0f7f4" },
  { id: "blue", label: "Biru", hex: "#4bb0f6", dark: "#4099d6", tint: "#1a2f3b", tintLight: "#e3f3fe" },
  { id: "indigo", label: "Nila", hex: "#6366f1", dark: "#4b4ed1", tint: "#1f203d", tintLight: "#eaeafe" },
  { id: "purple", label: "Ungu", hex: "#b47aff", dark: "#8e52db", tint: "#291e3b", tintLight: "#f2e9fe" },
  { id: "pink", label: "Merah Muda", hex: "#f886d0", dark: "#cc6ba7", tint: "#371f31", tintLight: "#fde8f6" },
  { id: "rose", label: "Mawar", hex: "#f43f5e", dark: "#c82342", tint: "#3b1b24", tintLight: "#ffe4e9" },
];

export type State = {
  xp: number;
  gems: number;
  streak: number;
  lastDay: string;
  completed: string[];
  xpToday: number;
  xpDay: string;
  lessonsToday: number;
  monthly: number;
  qCounted: number;
  name: string;
  onboarded: boolean;
  theme: ThemeMode;
  accent: AccentId;
};

const KEY = "pylearn.v2";
const day = (d = new Date()) => d.toISOString().slice(0, 10);

const blank: State = {
  xp: 0,
  gems: 0,
  streak: 0,
  lastDay: "",
  completed: [],
  xpToday: 0,
  xpDay: day(),
  lessonsToday: 0,
  monthly: 0,
  qCounted: 0,
  name: "",
  onboarded: false,
  theme: "dark",
  accent: "blue",
};

function applyAppearance(s: State) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const theme: ThemeMode = s.theme === "light" ? "light" : "dark";
  const accent =
    ACCENTS.find((a) => a.id === s.accent) ??
    ACCENTS.find((a) => a.id === "blue") ??
    ACCENTS[0];
  root.dataset.theme = theme;
  root.style.setProperty("--accent", accent.hex);
  root.style.setProperty("--accent-d", accent.dark);
  root.style.setProperty("--accent-soft", theme === "light" ? accent.tintLight : accent.tint);
}

let state: State = (() => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    const hasProgress = Array.isArray(raw.completed) && raw.completed.length > 0;
    const loaded: State = {
      ...blank,
      ...raw,
      onboarded: typeof raw.onboarded === "boolean" ? raw.onboarded : hasProgress,
      theme: raw.theme === "light" ? "light" : "dark",
      accent: ACCENTS.some((a) => a.id === raw.accent) ? raw.accent : "blue",
    };
    return loaded;
  } catch {
    return blank;
  }
})();

applyAppearance(state);

const subs = new Set<() => void>();
const set = (s: State) => {
  state = s;
  applyAppearance(s);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
  subs.forEach((f) => f());
};

export const useStore = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state
  );

export const setName = (name: string) => set({ ...state, name: name.trim() });

export const completeOnboarding = (name: string) =>
  set({
    ...state,
    name: name.trim() || "Pelajar",
    onboarded: true,
  });

export const setTheme = (theme: ThemeMode) => set({ ...state, theme });

export const setAccent = (accent: AccentId) => set({ ...state, accent });

export const resetProgress = () =>
  set({
    ...blank,
    xpDay: day(),
    theme: state.theme,
    accent: state.accent,
  });

export const questsOf = (s: State) => [
  { id: "xp", t: "Earn 30 XP", v: s.xpToday, m: 30 },
  { id: "les", t: "Complete 2 lessons", v: s.lessonsToday, m: 2 },
  { id: "str", t: "Reach a 3 day streak", v: s.streak, m: 3 },
];

export function completeLesson(id: string, xp: number) {
  const today = day(),
    yesterday = day(new Date(Date.now() - 864e5));
  const fresh = state.xpDay === today,
    first = !state.completed.includes(id);
  const ns: State = {
    ...state,
    xp: state.xp + xp,
    gems: state.gems + (first ? 10 : 2),
    completed: first ? [...state.completed, id] : state.completed,
    streak:
      state.lastDay === today
        ? state.streak
        : state.lastDay === yesterday
        ? state.streak + 1
        : 1,
    lastDay: today,
    xpDay: today,
    xpToday: (fresh ? state.xpToday : 0) + xp,
    lessonsToday: (fresh ? state.lessonsToday : 0) + 1,
  };
  const done = questsOf(ns).filter((q) => q.v >= q.m).length;
  const before = fresh ? state.qCounted : 0;
  ns.monthly = state.monthly + Math.max(0, done - before);
  ns.qCounted = done;
  set(ns);
}

export function completeLessons(ids: string[], xp: number) {
  const today = day(),
    yesterday = day(new Date(Date.now() - 864e5));
  const fresh = state.xpDay === today;
  const merged = Array.from(new Set([...state.completed, ...ids]));
  const newlyUnlocked = merged.length - state.completed.length;
  const ns: State = {
    ...state,
    xp: state.xp + xp,
    gems: state.gems + (newlyUnlocked > 0 ? 15 : 5),
    completed: merged,
    streak:
      state.lastDay === today
        ? state.streak
        : state.lastDay === yesterday
        ? state.streak + 1
        : 1,
    lastDay: today,
    xpDay: today,
    xpToday: (fresh ? state.xpToday : 0) + xp,
    lessonsToday: (fresh ? state.lessonsToday : 0) + 1,
  };
  set(ns);
}
