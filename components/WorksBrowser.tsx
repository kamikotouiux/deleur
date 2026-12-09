"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Appear, Parallax } from "./motion";
import WorkCard from "./WorkCard";
import { FILTERS, type Filter, type Work } from "@/content/works";

type Choice = Filter | "All";

/* Projects page: big title on the left column, category list on the second column
   (same guide as the nav), then the grid filtered by the chosen category. */
export default function WorksBrowser({ works }: { works: Work[] }) {
  const [active, setActive] = useState<Choice>("All");
  const shown = active === "All" ? works : works.filter((w) => w.filters.includes(active));
  const count = (c: Choice) => (c === "All" ? works.length : works.filter((w) => w.filters.includes(c)).length);

  return (
    <>
      <Appear as="section" className="works-hero works-hero--split">
        <Parallax speed={94} className="works-hero__group">
          <h1 className="h1">All works</h1>
          <ul className="cat-list" aria-label="Filter projects by category">
            {(["All", ...FILTERS] as Choice[]).map((c) => (
              <li key={c}>
                <button
                  type="button"
                  className={`cat${active === c ? " cat--on" : ""}`}
                  aria-pressed={active === c}
                  onClick={() => setActive(c)}
                >
                  <span className="mono">{c}</span>
                  <sup className="mono cat__count">{count(c)}</sup>
                </button>
              </li>
            ))}
          </ul>
        </Parallax>
        <div className="works-hero__bottom">
          <p className="mono mono--regular">Available for work</p>
          <p className="mono mono--regular">©2026 Deléur</p>
        </div>
      </Appear>
      <section className="works-list">
        {/* Changing the category fades the whole grid out and the new set in: no cards flying around */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            className="works-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
          >
            {shown.map((w, i) => (
              <WorkCard key={w.slug} work={w} priority={i < 2} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </>
  );
}
