"use client";

import { useEffect, useRef } from "react";

/* 3D ring of cards rotating around the X axis (replica of the RotorGallery setup:
   10 cards, 290×200, radius 220px, perspective 2500px, ~12°/s, draggable). */
export default function RotorGallery({ images, speed = 30 }: { images: string[]; speed?: number }) {
  const scene = useRef<HTMLDivElement>(null);
  const rot = useRef(0);
  const drag = useRef<{ y: number; r: number } | null>(null);
  const visible = useRef(true);

  useEffect(() => {
    const el = scene.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    let raf = 0;
    let last = performance.now();
    const degPerSec = 360 / speed;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!drag.current && visible.current) rot.current -= degPerSec * dt;
      el.style.setProperty("--rot", `${rot.current}deg`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [speed]);

  const step = 360 / images.length;
  return (
    <div
      className="rotor"
      onPointerDown={(e) => {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        drag.current = { y: e.clientX, r: rot.current };
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        rot.current = drag.current.r - (e.clientX - drag.current.y) * 0.3;
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <div ref={scene} className="rotor__scene" style={{ ["--rot" as string]: "0deg" }}>
        <div className="rotor__list">
          {images.map((src, i) => (
            <div className="rotor__item" key={i} style={{ ["--angle" as string]: `${i * step}deg` }}>
              <div className="rotor__face" style={{ backgroundImage: `url(${src})` }} />
              <div className="rotor__face rotor__face--back" style={{ backgroundImage: `url(${src})` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
