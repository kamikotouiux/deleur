"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Item = { id: number; x: number; y: number; src: string };

/* Image trail following the cursor (footer). Pauses over links and buttons. frequency ≈ images per ~1000px of travel,
   visibleFor in seconds. Card 190×240, frame grows from 0.35, image from 1.85. */
export default function CursorTrail({
  images,
  frequency = 11,
  visibleFor = 0.7,
  width = 190,
  height = 240,
}: {
  images: string[];
  frequency?: number;
  visibleFor?: number;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<Item[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const idx = useRef(0);
  const uid = useRef(0);

  useEffect(() => {
    // preload
    images.forEach((src) => {
      const i = new Image();
      i.src = src;
    });
  }, [images]);

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || window.matchMedia("(hover: none)").matches) return;
    const threshold = 1000 / frequency;
    const onMove = (e: PointerEvent) => {
      // like the original: no images over links / buttons and the "Talk about your project" label.
      // Checked by geometry: some of these have pointer-events: none, so e.target is the footer.
      const over = Array.from(host.querySelectorAll("a, button, .available")).some((el) => {
        const b = el.getBoundingClientRect();
        return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom;
      });
      if (over) {
        last.current = null;
        return;
      }
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const l = last.current;
      if (l && Math.hypot(x - l.x, y - l.y) < threshold) return;
      last.current = { x, y };
      const id = ++uid.current;
      const src = images[idx.current++ % images.length];
      setItems((v) => [...v.slice(-14), { id, x, y, src }]);
      setTimeout(() => setItems((v) => v.filter((i) => i.id !== id)), visibleFor * 1000);
    };
    const onLeave = () => (last.current = null);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [images, frequency, visibleFor]);

  return (
    <div ref={ref} className="footer__trail" aria-hidden style={{ pointerEvents: "none" }}>
      <AnimatePresence>
        {items.map((it) => (
          <motion.div
            key={it.id}
            style={{ position: "absolute", left: it.x - width / 2, top: it.y - height / 2, width, height, overflow: "hidden" }}
            initial={{ scale: 0.35, opacity: 1 }}
            animate={{ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 250, damping: 43, mass: 0.1 } }}
            exit={{ scale: 0.5, opacity: 0, filter: "blur(10px)", transition: { type: "spring", stiffness: 500, damping: 60, mass: 1 } }}
          >
            <motion.img
              src={it.src}
              alt=""
              className="cover"
              initial={{ scale: 1.85 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 250, damping: 43, mass: 0.1 }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
