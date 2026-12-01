"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/* In-view text effect: each letter comes out of a blur, rising slightly, with a short stagger.
   CSS transitions only (one IntersectionObserver per block), so long lists stay cheap.
   Screen readers get the plain text; the split letters are aria-hidden. */
export default function BlurText({
  text,
  className,
  stagger = 0.018, // s between letters
  maxDelay = 0.6, // s, cap so long lines don't crawl
  delay = 0,
  show,
}: {
  text: string;
  className?: string;
  stagger?: number;
  maxDelay?: number;
  delay?: number;
  /** control it from outside instead of the viewport */
  show?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (show !== undefined) return;
    const el = ref.current;
    if (!el) return;
    // While a page transition covers the screen, wait for the reveal so the effect is seen
    const covered = () => /^(cover|covered)$/.test(document.documentElement.dataset.pt ?? "");
    const start = () => {
      if (!covered()) return setInView(true);
      const go = () => setInView(true);
      window.addEventListener("pt:reveal", go, { once: true });
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          start();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  let n = 0;
  const words = text.split(" ");
  return (
    <span ref={ref} className={`blur-text${(show ?? inView) ? " is-in" : ""}${className ? ` ${className}` : ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, w) => (
          <span key={w}>
            <span className="blur-text__word">
              {Array.from(word).map((ch, c) => (
                <span key={c} className="blur-text__char" style={{ "--d": `${delay + Math.min(n++ * stagger, maxDelay)}s` } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
