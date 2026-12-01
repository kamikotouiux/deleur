"use client";

import { useEffect, useMemo, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import { site } from "@/content/site";
import { PRELOADER_KEY } from "@/content/preloader";

/* First-visit preloader. Port of the free Framer component "Slide Preloader" by DOT
   (framer.com/marketplace/components/slide-preloader), with the settings of its demo:
   260px 4:5 card flicking through the reel, brand name + padded counter above it (11px, 600),
   counter 0→100 over 3.2s, hold 0.35s, text slides up and the card clips away,
   then the whole screen fades out. Brand, images and background are ours.
   Shown once per browser session; an inline script in <head> (app/layout.tsx) hides it
   before first paint on later visits. */

const IMAGES = Array.from({ length: 8 }, (_, i) => `/media/preload/${String(i + 1).padStart(2, "0")}.webp`);
const DURATION = 3.2; // counter to 100, s ("editorial" preset)
const HOLD = 0.35; // at 100 before the centre leaves, s
const REVEAL_DELAY = 0.35; // on the clean canvas before the screen goes, s
const CYCLE_MS = 350; // per reel frame
const ENTRANCE = 0.85; // s
const EXIT = 0.85; // s
const EASE = [0.85, 0, 0.15, 1] as const;

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false); // centre elements out
  const [exiting, setExiting] = useState(false); // whole screen out
  const [count, setCount] = useState(0);
  const [frame, setFrame] = useState(0);
  const progress = useMotionValue(0);
  const images = useMemo(() => IMAGES, []);

  useEffect(() => {
    if (document.documentElement.classList.contains("pl-done") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("pl-done");
      setVisible(false);
      return;
    }
    images.forEach((src) => {
      const im = new Image();
      im.src = src;
    });
    const unsub = progress.on("change", (v) => setCount(Math.min(100, Math.floor(v))));
    const timers: number[] = [];
    const run = animate(progress, 100, {
      duration: DURATION,
      ease: EASE,
      onComplete: () => {
        timers.push(
          window.setTimeout(() => {
            setLeaving(true);
            timers.push(
              window.setTimeout(() => {
                setExiting(true);
                timers.push(
                  window.setTimeout(() => {
                    try {
                      sessionStorage.setItem(PRELOADER_KEY, "1");
                    } catch {}
                    document.documentElement.classList.add("pl-done");
                    setVisible(false);
                  }, (EXIT + 0.15) * 1000),
                );
              }, (0.38 + REVEAL_DELAY) * 1000),
            );
          }, HOLD * 1000),
        );
      },
    });
    return () => {
      run.stop();
      unsub();
      timers.forEach(clearTimeout);
    };
  }, [images, progress]);

  // Keep the page from scrolling underneath while it is on screen (smooth scroll listens to
  // wheel on window). Released as soon as the screen starts fading out.
  const blocking = visible && !exiting;
  useEffect(() => {
    if (!blocking) return;
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("wheel", block, { capture: true, passive: false });
    window.addEventListener("touchmove", block, { capture: true, passive: false });
    return () => {
      window.removeEventListener("wheel", block, { capture: true });
      window.removeEventListener("touchmove", block, { capture: true });
    };
  }, [blocking]);

  // reel
  useEffect(() => {
    if (!visible || leaving) return;
    const t = window.setInterval(() => setFrame((f) => (f + 1) % images.length), CYCLE_MS);
    return () => window.clearInterval(t);
  }, [visible, leaving, images.length]);

  useEffect(() => {
    if (exiting) window.scrollTo(0, 0);
  }, [exiting]);

  if (!visible) return null;

  const text = (delay: number) => ({
    initial: { y: "120%", opacity: 0 },
    animate: leaving
      ? { y: "-120%", opacity: 0, transition: { duration: 0.38, ease: EASE } }
      : { y: "0%", opacity: 1, transition: { duration: ENTRANCE, ease: EASE, delay } },
  });

  return (
    <motion.div
      className="preloader"
      aria-hidden
      animate={exiting ? { opacity: 0, transition: { duration: EXIT, ease: EASE } } : { opacity: 1 }}
      style={{ pointerEvents: exiting ? "none" : "auto" }}
    >
      <div className="preloader__center">
        <div className="preloader__card-wrap">
          <div className="preloader__head">
            <motion.div className="preloader__brand" {...text(0.04)}>
              {site.name}
            </motion.div>
            <motion.div className="preloader__count" {...text(0.08)}>
              {String(count).padStart(2, "0")}
            </motion.div>
          </div>
          <motion.div
            className="preloader__card"
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            animate={
              leaving
                ? { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.42, ease: EASE } }
                : { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: ENTRANCE, ease: EASE, delay: 0.1 } }
            }
          >
            {images.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="eager" style={{ display: i === frame ? "block" : "none" }} />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
