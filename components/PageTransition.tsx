"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";

/* Page transition: dark strips rise from the bottom with a stagger to cover the page,
   the route changes underneath, then the strips lift away upwards.
   Only ordinary internal links to another path use it. External links, anchors, same-page
   links, new-tab / modified clicks, downloads and Back / Forward navigate as usual. */

const STRIPS = 5;
const DURATION = 0.55; // per strip, seconds
const STAGGER = 0.05; // between strips, seconds
const PAUSE = 120; // fully covered before reveal, ms
const EASE = [0.76, 0, 0.24, 1] as const; // easeInOutQuart-like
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

  return (
    <div className={`page-transition${phase === "idle" ? "" : " page-transition--active"}`} aria-hidden>
      {Array.from({ length: STRIPS }, (_, i) => (
        <motion.div
          key={i}
          className="page-transition__strip"
          initial={false}
          animate={{ scaleY: shown ? 1 : 0 }}
          style={{ transformOrigin: phase === "reveal" ? "50% 0%" : "50% 100%" }}
          transition={{ duration: DURATION, ease: EASE, delay: i * STAGGER }}
          onAnimationComplete={() => {
            if (i !== last) return;
            if (phase === "cover") setPhase("covered");
            else if (phase === "reveal") {
              target.current = null;
              setPhase("idle");
            }
          }}
        />
      ))}
    </div>
  );
}
