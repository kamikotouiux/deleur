"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import WorkCard from "./WorkCard";
import { FILTERS, type Filter, type Work } from "@/content/works";

/* Projects page: title + category chips on the second grid column, then the filtered grid. */
export default function WorksBrowser({ works }: { works: Work[] }) {
  const [active, setActive] = useState<Filter | "All">("All");
  const shown = active === "All" ? works : works.filter((w) => w.filters.includes(active));
  const chips: (Filter | "All")[] = ["All", ...FILTERS];

  return (
    <>
      <section className="works-head">
        <div className="works-head__side">
          <p className="mono mono--regular">Available for work</p>
          <p className="mono mono--regular">©2026 Deléur</p>
        </div>
        <div className="works-head__main">
          <h1 className="h1 works-head__title">All works</h1>
          <div className="filters" role="tablist" aria-label="Filter projects">
            {chips.map((c) => {
              const count = c === "All" ? works.length : works.filter((w) => w.filters.includes(c)).length;
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active === c}
                  className={`filter${active === c ? " filter--on" : ""}`}
                  onClick={() => setActive(c)}
                >
                  <span className="mono">{c}</span>
                  <span className="mono filter__count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <section className="works-list">
        <motion.div layout className="works-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((w, i) => (
              <motion.div
                key={w.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", duration: 0.6, bounce: 0 }}
              >
                <WorkCard work={w} priority={i < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  );
}
