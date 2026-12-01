import Link from "next/link";
import { worksSorted } from "@/content/works";
import { Ticker } from "./motion";
import Magnify from "./Magnify";

/* Full-bleed "ALL WORKS" link block: three rows of project covers drifting in
   opposite directions, with a light veil in the middle so the label reads. */
export default function AllWorks({ title = "All works", tall = false }: { title?: string; tall?: boolean }) {
  const covers = worksSorted.map((w) => w.thumbnail);
  const rows = [covers, [...covers.slice(3), ...covers.slice(0, 3)], [...covers.slice(5), ...covers.slice(0, 5)]];
  return (
    <Link href="/works" className={`all-works${tall ? " all-works--tall" : ""}`} aria-label={title}>
      <div className="collage" aria-hidden>
        {rows.map((row, r) => (
          <Ticker key={r} velocity={24 + r * 6} reverse={r % 2 === 1}>
            {row.map((c) => (
              <div className="collage__tile" key={c.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={c.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: c.pos }} />
              </div>
            ))}
          </Ticker>
        ))}
      </div>
      <div className="collage__veil" />
      <div className="all-works__label">
        <Magnify text={title} range={500} boldness={0.2} smoothing={50} />
      </div>
    </Link>
  );
}
