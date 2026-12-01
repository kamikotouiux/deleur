"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { site } from "@/content/site";

/* Page transition: narrow strips (12 on desktop, 6 on phones), each made of two layers. On cover the black layer rises
   from the bottom and the background-coloured layer chases it and overlaps it, so the screen
   ends up blank; the route changes underneath. On reveal the light layer lifts away first and
   the black one trails behind it, leaving a black edge sweeping off the top.
   The studio name is printed small (nav size) on the light layer at the centre of the screen,
   so it is only glimpsed while the next page loads; nothing waits for it.
   Strips are clipped (clip-path), not scaled, so the printed name never stretches.
   Ordinary internal links to another path and the browser's Back / Forward use it. External
   links, anchors, same-page links, new-tab / modified clicks and downloads navigate as usual.
   Back / Forward: the URL has already changed when popstate fires, so the event is held back
   from Next's router (a capture listener on window runs before it), the screen is covered,
   then the same popstate is replayed for the router. Scroll positions are remembered per
   path and restored on Back / Forward (scroll restoration is manual for that reason). */

const STRIPS_DESKTOP = 12;
const STRIPS_PHONE = 6;
const DURATION = 0.6; // per layer, seconds
const STAGGER = 0.025; // between strips, seconds
const CHASE = 0.12; // delay of the second layer behind the first, seconds
const PAUSE = 80; // fully covered before reveal once the new page is there, ms
const EASE = [0.83, 0, 0.17, 1] as const; // easeInOutQuint
const FAILSAFE = 4000; // reveal anyway if the route never changes, ms

type Phase = "idle" | "cover" | "covered" | "reveal";

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const fromPath = useRef(pathname);
  const mode = useRef<"push" | "pop">("push");
  const popState = useRef<unknown>(null);
  const replaying = useRef(false);
  const scrollByPath = useRef(new Map<string, number>());
  const renderedPath = useRef(pathname);
  useEffect(() => {
    renderedPath.current = pathname;
  }, [pathname]);
  const [strips, setStrips] = useState(STRIPS_DESKTOP);

  // page width without the scrollbar, so strips land on whole pixels and the label is centred
  const [vw, setVw] = useState(0);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 809.98px)");
    const set = () => {
      setStrips(mq.matches ? STRIPS_PHONE : STRIPS_DESKTOP);
      setVw(document.documentElement.clientWidth);
    };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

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
      scrollByPath.current.set(location.pathname, window.scrollY);
      mode.current = "push";
      router.prefetch(target.current);
      setPhase("cover");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Back / Forward
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const onPop = (e: PopStateEvent) => {
      if (replaying.current) {
        replaying.current = false; // our own replay: let the router have it
        return;
      }
      const from = renderedPath.current;
      if (location.pathname === from) return; // same page (e.g. an anchor)
      if (target.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.stopImmediatePropagation();
      scrollByPath.current.set(from, window.scrollY);
      popState.current = e.state;
      mode.current = "pop";
      fromPath.current = from;
      target.current = location.pathname + location.search + location.hash;
      setPhase("cover");
    };
    window.addEventListener("popstate", onPop, true);
    return () => window.removeEventListener("popstate", onPop, true);
  }, []);

  // Covered: change the route underneath
  useEffect(() => {
    if (phase !== "covered" || !target.current) return;
    if (mode.current === "pop") {
      replaying.current = true;
      window.dispatchEvent(new PopStateEvent("popstate", { state: popState.current }));
    } else {
      router.push(target.current);
    }
    const t = window.setTimeout(() => setPhase("reveal"), FAILSAFE);
    return () => window.clearTimeout(t);
  }, [phase, router]);

  // New page rendered: short hold, then reveal
  useEffect(() => {
    if (phase !== "covered" || pathname === fromPath.current) return;
    // new page from a link starts at the top; Back / Forward returns to where you were
    const y = mode.current === "pop" ? (scrollByPath.current.get(pathname) ?? 0) : 0;
    requestAnimationFrame(() => window.scrollTo(0, y));
    const t = window.setTimeout(() => setPhase("reveal"), PAUSE);
    return () => window.clearTimeout(t);
  }, [pathname, phase]);

  const shown = phase === "cover" || phase === "covered";
  const last = strips - 1;
  // clip from the bottom on cover, collapse towards the top on reveal
  const clip = shown ? "inset(0% 0% 0% 0%)" : phase === "reveal" ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";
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

  // whole-pixel columns: edges of neighbours meet exactly, no hairline seams
  const edge = (i: number) => Math.round((i * vw) / strips);
  const layers = (layer: "dark" | "light") =>
    Array.from({ length: strips }, (_, i) => (
      <motion.div
        key={`${layer}-${i}`}
        className={`page-transition__layer page-transition__layer--${layer}`}
        style={{ left: edge(i), width: edge(i + 1) - edge(i) }}
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: clip }}
        transition={phase === "idle" ? { duration: 0 } : { duration: DURATION, ease: EASE, delay: delay(i, layer) }}
        onAnimationComplete={() => {
          // the trailing layer of the last strip finishes last
          const trailing = phase === "reveal" ? "dark" : "light";
          if (i === last && layer === trailing) done();
        }}
      >
        {layer === "light" && (
          // one page-wide label per strip, shifted so the pieces line up into one centred word
          <span className="page-transition__brand mono" style={{ left: -edge(i), width: vw }}>
            {site.name}
          </span>
        )}
      </motion.div>
    ));

  return (
    <div className={`page-transition${phase === "idle" ? "" : " page-transition--active"}`} aria-hidden>
      {/* every dark layer sits under every light layer */}
      <div className="page-transition__plane">{layers("dark")}</div>
      <div className="page-transition__plane">{layers("light")}</div>
    </div>
  );
}
