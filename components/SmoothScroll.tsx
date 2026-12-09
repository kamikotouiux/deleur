"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* Lenis smooth scrolling (Framer "Lenis" component, intensity 12). */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, anchors: { offset: 0 } });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New page → start at the top, or at the hash target if there is one.
  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        requestAnimationFrame(() => lenis?.scrollTo(el as HTMLElement, { immediate: false }));
        return;
      }
    }
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
