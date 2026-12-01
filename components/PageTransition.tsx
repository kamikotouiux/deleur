"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";

/* Page transition: three strips, each made of two layers. On cover the black layer rises
   from the bottom and the background-coloured layer chases it and overlaps it, so the screen
   ends up blank; the route changes underneath. On reveal the light layer lifts away first and
   the black one trails behind it, leaving a black edge sweeping off the top.
   Only ordinary internal links to another path use it. External links, anchors, same-page
   links, new-tab / modified clicks, downloads and Back / Forward navigate as usual. */

const STRIPS = 3;
const DURATION = 0.6; // per layer, seconds
const STAGGER = 0.07; // between strips, seconds
const CHASE = 0.14; // delay of the second layer behind the first, seconds
const PAUSE = 120; // fully covered before reveal, ms
const EASE = [0.83, 0, 0.17, 1] as const; // easeInOutQuint
const FAILSAFE = 4000; // reveal anyway if the route never changes, ms

type Phase = "idle" | "cover" | "covered" | "reveal";

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const fromPath = useRef(pathname);

  // Intercept clicks before Next's <Link> handles them
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      e.preventDefault();
      e.stopPropagation();
      if (target.current) return; // a transition is already running
      target.current = url.pathname + url.search + url.hash;
      fromPath.current = location.pathname;
      router.prefetch(target.current);
      setPhase("cover");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Covered: change the route underneath
  useEffect(() => {
    if (phase !== "covered" || !target.current) return;
    router.push(target.current);
    const t = window.setTimeout(() => setPhase("reveal"), FAILSAFE);
    return () => window.clearTimeout(t);
  }, [phase, router]);

  // New page rendered: short hold, then reveal
  useEffect(() => {
    if (phase !== "covered" || pathname === fromPath.current) return;
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => setPhase("reveal"), PAUSE);
    return () => window.clearTimeout(t);
  }, [pathname, phase]);

  const shown = phase === "cover" || phase === "covered";
  const last = STRIPS - 1;
  const origin = phase === "reveal" ? "50% 0%" : "50% 100%";
  // cover: black first, light second; reveal: light first, black second
  const delay = (i: number, layer: "dark" | "light") =>
    i * STAGGER + ((phase === "reveal" ? layer === "dark" : layer === "light") ? CHASE : 0);
  const done = () => {
    if (phase === "cover") setPhase("covered");
    else if (phase === "reveal") {
      target.current = null;
      setPhase("idle");
    }
  };

  return (
    <div className={`page-transition${phase === "idle" ? "" : " page-transition--active"}`} aria-hidden>
      {Array.from({ length: STRIPS }, (_, i) => (
        <div key={i} className="page-transition__strip">
          {(["dark", "light"] as const).map((layer) => (
            <motion.div
              key={layer}
              className={`page-transition__layer page-transition__layer--${layer}`}
              initial={false}
              animate={{ scaleY: shown ? 1 : 0 }}
              style={{ transformOrigin: origin }}
              transition={{ duration: DURATION, ease: EASE, delay: delay(i, layer) }}
              onAnimationComplete={() => {
                // the trailing layer of the last strip finishes last
                const trailing = phase === "reveal" ? "dark" : "light";
                if (i === last && layer === trailing) done();
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
