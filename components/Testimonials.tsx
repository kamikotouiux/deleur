"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { LineReveal } from "./motion";

type T = { quote: string; name: string; role: string; photo: string };

/* Home testimonials: cycles every 6s, click anywhere to advance, dots to jump. */
export default function Testimonials({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [first, setFirst] = useState(true);
  const next = useCallback(() => {
    setFirst(false);
    setI((v) => (v + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    const t = setTimeout(next, 6000);
    return () => clearTimeout(t);
  }, [i, next]);

  const t = items[i];
  return (
    <section className="testimonials" aria-roledescription="carousel">
      <div className="testimonials__inner" onClick={next}>
        <div className="testimonials__container">
          <p className="mono" style={{ textAlign: "center", whiteSpace: "pre-wrap" }}>
            What clients say
          </p>
          <div style={{ display: "flex", justifyContent: "center", width: "100%" }} key={`q${i}`}>
            <LineReveal as="h3" className="h3 h3--testimonial testimonial__quote" text={t.quote} trigger={first ? "inView" : "mount"} />
          </div>
          <div className="client">
            <div className="client__info" key={`c${i}`}>
              <div className="client__name">
                <LineReveal as="p" className="mono" text={t.name} trigger={first ? "inView" : "mount"} />
                <LineReveal as="p" className="mono mono--dim" text={t.role} trigger={first ? "inView" : "mount"} />
              </div>
              <motion.div
                className="client__photo"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", duration: 1.2, bounce: 0 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.photo} alt="" width={44} height={44} />
              </motion.div>
            </div>
            <div className="dots" onClick={(e) => e.stopPropagation()}>
              {items.map((_, k) => (
                <button
                  key={k}
                  aria-label={`Testimonial ${k + 1}`}
                  aria-current={k === i}
                  onClick={() => {
                    setFirst(false);
                    setI(k);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Single testimonial used on case study pages. */
export function TestimonialSingle({ quote, name, role, photo }: T) {
  return (
    <section className="case-testimonial">
      <div className="testimonials__container" style={{ gap: 40, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <LineReveal as="h3" className="h3 h3--testimonial testimonial__quote" text={quote} />
        </div>
        <div className="client__info">
          <div className="client__name">
            <LineReveal as="p" className="mono" text={name} />
            <LineReveal as="p" className="mono mono--dim" text={role} />
          </div>
          <motion.div
            className="client__photo"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", duration: 1.2, bounce: 0 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="" width={44} height={44} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
