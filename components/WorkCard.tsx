import Link from "next/link";
import type { Work } from "@/content/works";
import tones from "@/content/tag-tones.json";
import { PlusIcon } from "./ui";

export default function WorkCard({ work, priority = false }: { work: Work; priority?: boolean }) {
  return (
    <Link
      href={`/works/${work.slug}`}
      className={`work-card${(tones as Record<string, string>)[work.thumbnail.src] === "dark" ? " work-card--on-dark" : ""}`}
    >
      <div className="work-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="cover"
          src={work.thumbnail.src}
          alt={work.thumbnail.alt ?? work.title}
          width={work.thumbnail.w}
          height={work.thumbnail.h}
          style={{ objectPosition: work.thumbnail.pos }}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <div className="work-card__content">
        <div className="work-card__info">
          <div className="tags">
            <div className="tag">
              <span className="tag__dot" />
              <h3 className="mono">{work.title}</h3>
            </div>
            <div className="tag">
              <p className="mono">{work.industry}</p>
            </div>
            <div className="tag">
              <p className="mono">{work.year}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="work-card__plus" aria-hidden>
        <PlusIcon color="#f0f0f0" strokeWidth={2} />
      </div>
    </Link>
  );
}
