"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";

/* "Slide In" mask reveal for case visuals, after the free Framer component "Image Mask Reveal"
   (framer.com/marketplace/components/mask-reveal), settings of its Slide In demo:
   the mask opens from the top edge downwards (clip-path), the picture slides down 15% and
   settles from 120% zoom, spring (stiffness 200, damping 60, mass 1.5).
   Starts when the item's top passes 10% above the bottom of the screen; plays once. */

const SPRING = { type: "spring" as const, stiffness: 200, damping: 60, mass: 1.5 };

export default function MaskReveal({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className={className} style={{ position: "relative", overflow: "hidden", isolation: "isolate", ...style }}>
      <motion.div
        style={{ position: "absolute", inset: 0, willChange: "clip-path" }}
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={SPRING}
      >
        <motion.div
          style={{ position: "absolute", inset: 0, willChange: "transform" }}
          initial={{ y: "-15%", scale: 1.2 }}
          animate={inView ? { y: "0%", scale: 1 } : undefined}
          transition={SPRING}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
