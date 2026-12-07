import Lottie from "lottie-react";
import { useEffect, useState } from "react";
import type { Variants } from "framer-motion";
import sparkle from "./sparkle.json";
import ring from "./yellow_ring.json";
import streakAnim from "./STREAK_INCREMENT.json";
import correctSrc from "./correct.mp3";
import incorrectSrc from "./incorrect.mp3";
import doneSrc from "./completeLesson.mp3";
import extraSrc from "./completeLessonExtra.mp3";

// Animation + SFX assets come from the pre-overhaul ludolang repo (vector Lotties, no mascots).
export const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const anims = { sparkle, ring, streak: streakAnim };
export function Burst({ name, size, loop = false, className = "" }: { name: keyof typeof anims; size: number; loop?: boolean; className?: string }) {
  if (reduced()) return null;
  return <Lottie animationData={anims[name]} loop={loop} autoplay className={"burst " + className} style={{ width: size, height: size }} aria-hidden />;
}

const mk = (src: string) => { const a = new Audio(src); a.preload = "auto"; return a; };
const sounds = { correct: mk(correctSrc), incorrect: mk(incorrectSrc), done: mk(doneSrc), extra: mk(extraSrc) };
let muted = (() => { try { return localStorage.getItem("pylearn.muted") === "1"; } catch { return false; } })();
export const isMuted = () => muted;
export const toggleMute = () => { muted = !muted; try { localStorage.setItem("pylearn.muted", muted ? "1" : "0"); } catch {} return muted; };
export const sfx = (n: keyof typeof sounds) => { if (muted) return; const a = sounds[n]; try { a.currentTime = 0; void a.play().catch(() => {}); } catch {} };

// ludolang's bottom-up spring for the feedback sheet
export const bottomUp: Variants = {
  initial: { y: 40, opacity: 0, scaleY: 0.9 },
  animate: { y: 0, opacity: 1, scaleY: 1, transition: { type: "spring", stiffness: 800, damping: 25 } },
};

export function CountUp({ to, ms = 900, prefix = "", suffix = "" }: { to: number; ms?: number; prefix?: string; suffix?: string }) {
  const [v, setV] = useState(reduced() ? to : 0);
  useEffect(() => {
    if (reduced()) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min((t - t0) / ms, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return <>{prefix}{v}{suffix}</>;
}
