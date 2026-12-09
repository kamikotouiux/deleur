"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Work } from "@/content/works";

const spring = { type: "spring" as const, stiffness: 130, damping: 30, mass: 0.1 };

/* "More works" preview: a clean landscape crop of the cover + one quiet caption line. */
export default function NextCard({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.slug}`} className="next-card">
      <motion.div className="next-card__img" initial={{ scale: 0.85, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={spring}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cover" src={work.thumbnail.src} alt={work.title} style={{ objectPosition: work.thumbnail.pos }} loading="lazy" decoding="async" />
      </motion.div>
      <div className="next-card__caption">
        <p className="mono next-card__title">{work.title}</p>
        <p className="mono mono--dim">{work.industry}</p>
      </div>
    </Link>
  );
}
