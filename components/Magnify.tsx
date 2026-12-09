"use client";

import { useEffect, useRef } from "react";

/* Letters swell (wider, slightly shorter, bolder stroke) as the cursor gets close.
   range = diameter of influence in px, boldness 0..1, smoothing 0..100. */
export default function Magnify({ text, range = 500, boldness = 0.2, smoothing = 50 }: { text: string; range?: number; boldness?: number; smoothing?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(hover: none)").matches) return;
    const spans = Array.from(root.querySelectorAll<HTMLSpanElement>("span"));
    // Base geometry is measured with transforms cleared, relative to the root, so the
    // per-frame math never reads back its own output.
    let base: { cx: number; cy: number; w: number }[] = [];
    const measure = () => {
      spans.forEach((s) => (s.style.transform = ""));
      const rr = root.getBoundingClientRect();
      base = spans.map((s) => {
        const r = s.getBoundingClientRect();
        return { cx: r.left - rr.left + r.width / 2, cy: r.top - rr.top + r.height / 2, w: r.width };
      });
    };
    measure();
    const onResize = measure;
    let tx = -1e4, ty = -1e4, cx = -1e4, cy = -1e4, raf = 0;
    const k = 1 - Math.min(0.95, smoothing / 110); // follow factor per frame
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (cx < -1e3) { cx = tx; cy = ty; }
    };
    const frame = () => {
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      let cum = 0;
      const offs: number[] = [];
      const scales: [number, number][] = [];
      const rr = root.getBoundingClientRect();
      spans.forEach((s, i) => {
        const b = base[i];
        const dx = rr.left + b.cx - cx;
        const dy = rr.top + b.cy - cy;
        const d = Math.max(0, Math.min(1, 1 - Math.hypot(dx, dy) / (range / 2)));
        const sx = 1 + d * 0.285 * boldness;
        const sy = 1 - d * 0.072 * boldness;
        const half = (b.w * (sx - 1)) / 2;
        cum += half;
        offs[i] = cum;
        cum += half;
        scales[i] = [sx, sy];
        s.style.webkitTextStroke = d > 0 ? `${(d * boldness) / 10}em` : "";
      });
      const total = cum;
      spans.forEach((s, i) => {
        const [sx, sy] = scales[i];
        s.style.transform = `translateX(${offs[i] - total / 2}px) scale(${sx}, ${sy})`;
      });
      raf = requestAnimationFrame(frame);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("resize", onResize);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, [range, boldness, smoothing]);

  return (
    <p ref={ref} className="magnify" aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden>
          {c === " " ? " " : c}
        </span>
      ))}
    </p>
  );
}
