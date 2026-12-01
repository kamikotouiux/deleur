"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Work } from "@/content/works";

const spring = { type: "spring" as const, stiffness: 130, damping: 30, mass: 0.1 };

export default function NextCard({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.slug}`} className="next-card">
      <motion.div className="next-card__img" initial={{ scale: 0.7 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={spring}>
        <motion.img
          className="cover"
          src={work.thumbnail.src}
          alt={work.title}
          style={{ objectPosition: work.thumbnail.pos }}
          initial={{ scale: 1.4 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={spring}
        />
      </motion.div>
      <p className="mono">{work.title}</p>
    </Link>
  );
}
