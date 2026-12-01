"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";

/* Endless marquee you can grab: it drifts left at `velocity` px/s, follows the pointer
   while dragged, and on release keeps the throw speed and eases back to the drift
   (exponential friction). Vertical page scroll on touch still works (touch-action: pan-y). */
export default function DragTicker({
  children,
  velocity = 100,
  friction = 2.2, // 1/s: how fast a throw decays back to the drift
  maxThrow = 6000, // px/s cap for a fling
  className,
}: {
  children: ReactNode;
  velocity?: number;
  friction?: number;
  maxThrow?: number;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);
  const [dragging, setDragging] = useState(false);

  // shared mutable state for the animation loop
  const s = useRef({ x: 0, width: 0, v: 0, drag: false, lastX: 0, lastT: 0, dragV: 0 });

  useEffect(() => {
    const measure = () => {
      if (!wrap.current || !set.current) return;
      const gap = parseFloat(getComputedStyle(set.current).columnGap) || 0;
      const w = set.current.getBoundingClientRect().width + gap;
      s.current.width = w;
      setCopies(Math.max(3, Math.ceil(wrap.current.offsetWidth / Math.max(1, w)) + 2));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    if (set.current) ro.observe(set.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const st = s.current;
      if (!st.drag) {
        // throw speed decays towards zero, the base drift is always added
        st.v *= Math.exp(-friction * dt);
        if (Math.abs(st.v) < 1) st.v = 0;
        st.x += (st.v - (reduce ? 0 : velocity)) * dt;
      }
      if (st.width > 0) {
        // keep x in (-width, 0] so the copies always cover the strip
        st.x = ((st.x % st.width) - st.width) % st.width;
      }
      if (track.current) track.current.style.transform = `translate3d(${st.x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [velocity, friction]);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = s.current;
    st.drag = true;
    st.v = 0;
    st.dragV = 0;
    st.lastX = e.clientX;
    st.lastT = performance.now();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.drag) return;
    const now = performance.now();
    const dx = e.clientX - st.lastX;
    const dt = Math.max(1, now - st.lastT) / 1000;
    st.x += dx;
    // smoothed pointer velocity, px/s
    st.dragV = st.dragV * 0.6 + (dx / dt) * 0.4;
    st.lastX = e.clientX;
    st.lastT = now;
  };
  const onUp = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.drag) return;
    st.drag = false;
    // a pause before release kills the throw
    const idle = performance.now() - st.lastT > 80;
    const throwV = idle ? 0 : Math.max(-maxThrow, Math.min(maxThrow, st.dragV));
    // the drift is added separately in the loop, so store the throw relative to it
    st.v = throwV + velocity;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
    setDragging(false);
  };

  const items = Children.toArray(children);
  return (
    <div
      ref={wrap}
      className={`ticker drag-ticker${dragging ? " drag-ticker--dragging" : ""} ${className ?? ""}`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onDragStart={(e) => e.preventDefault()}
    >
      <div ref={track} className="ticker__track drag-ticker__track">
        {Array.from({ length: copies }).map((_, c) => (
          <div key={c} ref={c === 0 ? set : undefined} className="ticker__set" aria-hidden={c > 0 ? true : undefined}>
            {items.map((it, i) => (
              <div className="ticker__item" key={i}>
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
