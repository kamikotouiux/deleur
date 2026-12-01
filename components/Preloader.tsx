"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { PRELOADER_KEY } from "@/content/preloader";

/* First-visit preloader: a small frame flicks through the case previews, the studio name and
   a 00→100 counter sit in masks at the bottom. At 100 it leaves in two steps: the content slides
   up out of its masks, then the panel is wiped away from the bottom up.
   Shown once per browser session (sessionStorage). An inline script in <head> (app/layout.tsx)
   hides it before first paint on later visits, so it never flashes. */

const IMAGES = Array.from({ length: 8 }, (_, i) => `/media/preload/${String(i + 1).padStart(2, "0")}.webp`);
const DURATION = 2600; // counter run when the page is already loaded, ms
const HOLD = 250; // at 100 before leaving, ms
const STEP = 320; // per preview in the frame, ms
const OUT = 650; // content leaving, ms
const WIPE = 900; // panel wipe, ms

type Phase = "count" | "out" | "wipe" | "done";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("count");
  const [n, setN] = useState(0);
  const [slide, setSlide] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("pl-done")) {
      setPhase("done");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("pl-done");
      setPhase("done");
      return;
    }
    // block page scrolling (also smooth-scroll's wheel handler) while it runs
    const block = (e: Event) => {
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("wheel", block, { capture: true, passive: false });
    window.addEventListener("touchmove", block, { capture: true, passive: false });

    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    // counter: eased run to 100, parks at 90 until the page has loaded
    let raf = 0;
    let shown = 0;
    const t0 = performance.now();
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const tick = (now: number) => {
      const target = Math.round(ease(Math.min(1, (now - t0) / DURATION)) * 100);
      shown = loaded.current ? target : Math.min(target, 90);
      setN(shown);
      if (shown < 100) raf = requestAnimationFrame(tick);
      else {
        window.setTimeout(() => setPhase("out"), HOLD);
      }
    };
    raf = requestAnimationFrame(tick);

    const reel = window.setInterval(() => setSlide((s) => s + 1), STEP);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(reel);
      window.removeEventListener("wheel", block, { capture: true });
      window.removeEventListener("touchmove", block, { capture: true });
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (phase === "out") {
      const t = window.setTimeout(() => setPhase("wipe"), OUT - 150);
      return () => window.clearTimeout(t);
    }
    if (phase === "wipe") {
      window.scrollTo(0, 0);
      const t = window.setTimeout(() => {
        try {
          sessionStorage.setItem(PRELOADER_KEY, "1");
        } catch {}
        document.documentElement.classList.add("pl-done");
        setPhase("done");
      }, WIPE);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  if (phase === "done") return null;

  const current = slide % IMAGES.length;
  return (
    <div className={`preloader preloader--${phase}`} aria-hidden>
      <div className="preloader__frame-in">
      <div className="preloader__frame">
        {IMAGES.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt=""
            className={`preloader__img${i === current ? " is-on" : ""}${i === (current + IMAGES.length - 1) % IMAGES.length && slide > 0 ? " is-off" : ""}`}
            decoding="async"
          />
        ))}
      </div>
      </div>
      <div className="preloader__bottom">
        <span className="preloader__mask">
          <span className="preloader__brand">{site.name}</span>
        </span>
        <span className="preloader__mask">
          <span className="preloader__count">{String(n).padStart(2, "0")}</span>
        </span>
      </div>
    </div>
  );
}
