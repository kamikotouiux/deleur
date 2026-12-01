"use client";

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  Children,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Framer "Appear" effect (trigger: on mount). Spring with duration + no bounce. */
export function Appear({
  children,
  y = 45,
  delay = 0.2,
  duration = 1.2,
  scale,
  className,
  style,
  as = "div",
  inView = false,
}: {
  children: ReactNode;
  y?: number;
  delay?: number;
  duration?: number;
  scale?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "nav" | "a";
  inView?: boolean;
}) {
  const M = motion[as] as typeof motion.div;
  const initial = { opacity: scale === undefined ? 0 : 1, y: scale === undefined ? y : 0, scale: scale ?? 1 };
  const target = { opacity: 1, y: 0, scale: 1 };
  const transition = { type: "spring" as const, duration, bounce: 0, delay };
  return inView ? (
    <M className={className} style={style} initial={initial} whileInView={target} viewport={{ once: true, amount: 0 }} transition={transition}>
      {children}
    </M>
  ) : (
    <M className={className} style={style} initial={initial} animate={target} transition={transition}>
      {children}
    </M>
  );
}

/* Framer "Parallax" (speed in %, 100 = normal scroll). */
export function Parallax({ speed, children, className, style }: { speed: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => v * (1 - speed / 100));
  return (
    <motion.div className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}

/* Framer "Transform – in view": slides (and optionally fades) into place when the element enters the viewport. */
export function ScrollShift({
  children,
  className,
  style,
  y = 30,
  opacity,
  as = "div",
  spring = { stiffness: 160, damping: 30, mass: 0.1 },
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
  opacity?: number;
  as?: "div" | "span";
  spring?: { stiffness: number; damping: number; mass: number };
}) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      style={style}
      initial={{ y, opacity: opacity ?? 1 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ type: "spring", ...spring }}
    >
      {children}
    </M>
  );
}

/* Scroll-linked parallax for media (port of the ParallaxMedia behaviour). */
export function useMediaParallax(ref: React.RefObject<HTMLElement | null>, parallax = 15) {
  const [base, setBase] = useState(0);
  useIsoLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setBase(e.contentRect.height));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, [ref]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const pct = Math.min(60, Math.max(5, parallax)) / 100;
  const overflow = base > 0 ? Math.min(480, Math.max(40, base * pct)) : 0;
  const scale = base > 0 ? 1 + overflow / base : 1.2;
  const y = useTransform(scrollYProgress, [0, 1], [-overflow / 2, overflow / 2]);
  return { y, scale };
}

export function ParallaxMedia({
  src,
  alt = "",
  video,
  parallax = 15,
  className,
  style,
  brightness,
  priority = false,
}: {
  src?: string;
  alt?: string;
  video?: string;
  parallax?: number;
  className?: string;
  style?: CSSProperties;
  brightness?: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { y, scale } = useMediaParallax(ref, parallax);
  return (
    <div ref={ref} className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      <motion.div style={{ position: "absolute", inset: 0, y, scale, willChange: "transform", filter: brightness ? `brightness(${brightness})` : undefined }}>
        {video ? (
          <video className="cover" style={{ position: "absolute", inset: 0 }} src={video} poster={src} autoPlay loop muted playsInline preload="auto" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="cover" style={{ position: "absolute", inset: 0 }} src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" draggable={false} />
        )}
      </motion.div>
    </div>
  );
}

/* Framer "Text effect" (tokenization: line). Each rendered line slides up 50px and fades in. */
export function LineReveal({
  text,
  as: Tag = "p",
  className,
  style,
  trigger = "inView",
  delayStep = 0.05,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  trigger?: "inView" | "mount";
  delayStep?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [lines, setLines] = useState<number[] | null>(null); // line index for each word
  const inView = useInView(ref, { once: true, amount: 0 });
  const words = text.split(/(\s+)/).filter((w) => w.length);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
      let line = -1;
      let lastTop = -Infinity;
      const res = spans.map((s) => {
        const t = s.offsetTop;
        if (t > lastTop + 2) {
          line++;
          lastTop = t;
        }
        return line;
      });
      setLines(res);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  const play = trigger === "mount" ? true : inView;
  let wi = -1;
  return (
    <Tag ref={ref} className={className} style={style}>
      {words.map((w, i) => {
        if (/^\s+$/.test(w)) return w;
        wi++;
        const line = lines?.[wi] ?? 0;
        return (
          <motion.span
            key={i}
            data-w=""
            style={{ display: "inline-block", whiteSpace: "pre" }}
            initial={{ opacity: 0, y: 50 }}
            animate={play && lines ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ type: "spring", duration: 1, bounce: 0, delay: line * delayStep }}
          >
            {w}
          </motion.span>
        );
      })}
    </Tag>
  );
}

/* Infinite marquee (Framer Ticker). velocity in px/s, moving left. */
export function Ticker({
  children,
  velocity = 100,
  className,
  setClassName,
  reverse = false,
}: {
  children: ReactNode;
  velocity?: number;
  className?: string;
  setClassName?: string;
  reverse?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const set = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);
  const [shift, setShift] = useState(0);
  const [gapPx, setGapPx] = useState(0);

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!wrap.current || !set.current) return;
      const s = set.current;
      const gap = parseFloat(getComputedStyle(s).columnGap) || 0;
      const w = s.getBoundingClientRect().width + gap;
      setShift(w);
      setGapPx(gap);
      setCopies(Math.max(2, Math.ceil(wrap.current.offsetWidth / Math.max(1, w)) + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    if (set.current) ro.observe(set.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  const items = Children.toArray(children);
  const duration = shift > 0 ? shift / velocity : 0;
  return (
    <div ref={wrap} className={`ticker ${className ?? ""}`}>
      <div
        className="ticker__track"
        style={
          {
            "--shift": `${-shift}px`,
            gap: `${gapPx}px`,
            animation: duration ? `ticker ${duration}s linear infinite${reverse ? " reverse" : ""}` : undefined,
          } as CSSProperties
        }
      >
        {Array.from({ length: copies }).map((_, c) => (
          <div
            key={c}
            ref={c === 0 ? set : undefined}
            className={`ticker__set ${setClassName ?? ""}`}
            aria-hidden={c > 0 ? true : undefined}
          >
            {items.map((it, i) => (
              <div className="ticker__item" key={i}>
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
      <style>{`@keyframes ticker { from { transform: translateX(0) } to { transform: translateX(var(--shift)) } }`}</style>
    </div>
  );
}

export type { MotionValue };
