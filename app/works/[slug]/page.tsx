import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AllWorks from "@/components/AllWorks";
import Footer from "@/components/Footer";
import { Appear, ScrollShift } from "@/components/motion";
import NextCard from "@/components/NextCard";
import { TestimonialSingle } from "@/components/Testimonials";
import { WhiteButton } from "@/components/ui";
import { site } from "@/content/site";
import { getWork, works, type Img } from "@/content/works";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = getWork((await params).slug);
  return w ? { title: `${w.title} — James Collins`, description: w.deliverablesDescription } : {};
}

function MediaItem({ img, full }: { img: Img; full?: boolean }) {
  return (
    <div className={`case-media__item${full ? " case-media__item--full" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cover" src={img.src} alt={img.alt ?? ""} width={img.w} height={img.h} loading="lazy" decoding="async" />
    </div>
  );
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const work = getWork((await params).slug);
  if (!work) notFound();
  const m = work.media;
  const next = work.next.map((s) => getWork(s)).filter(Boolean) as NonNullable<ReturnType<typeof getWork>>[];

  return (
    <>
      <main className="main">
        <Appear as="section" className="case-hero">
          <div className="case-hero__spacer" />
          <div className="case-info">
            <ScrollShift>
              <h1 className="h2">{work.title}</h1>
            </ScrollShift>
            <div className="case-tags">
              <div>
                <span className="pill mono">{work.year}</span>
                <span className="pill mono">{work.industry}</span>
              </div>
              <div>
                <WhiteButton href={work.liveUrl} external>
                  Visit website
                </WhiteButton>
              </div>
            </div>
          </div>
          <div className="case-thumb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="cover" src={work.thumbnail.src} alt={work.title} width={work.thumbnail.w} height={work.thumbnail.h} />
          </div>
        </Appear>

        <section className="case-about">
          <div>
            <p className="mono mono--dim">Overview</p>
            <p className="h3 case-about__text">{work.description}</p>
          </div>
          <div>
            <p className="mono mono--dim">Deliverbles</p>
            <p className="body16 case-about__sub">{work.deliverablesDescription}</p>
            <div className="deliverables">
              {work.deliverables.map((d) => (
                <div className="deliverable hairline-top" key={d}>
                  <p className="mono">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-media">
          <MediaItem img={m[0]} />
          <MediaItem img={m[1]} />
          <MediaItem img={m[2]} full />
          <MediaItem img={m[3]} />
          <MediaItem img={m[4]} />
          <MediaItem img={m[5]} full />
          <TestimonialSingle
            quote={work.testimonial.quote}
            name={work.testimonial.name}
            role={work.testimonial.role}
            photo={work.testimonial.photo.src}
          />
          <MediaItem img={m[6]} />
          <MediaItem img={m[7]} />
          <MediaItem img={m[8]} full />
          <MediaItem img={m[9]} />
          <MediaItem img={m[10]} />
          <MediaItem img={m[11]} full />
          <MediaItem img={m[12]} />
          <MediaItem img={m[13]} />
        </section>

        <section className="more-works">
          <div className="more-works__row">
            <div>
              <p className="mono">More works</p>
            </div>
            <div className="more-works__cards">
              {next.map((n) => (
                <NextCard key={n.slug} work={n} />
              ))}
            </div>
          </div>
        </section>

        <AllWorks image={site.allWorks.image} tall />
      </main>
      <Footer />
    </>
  );
}

export const dynamicParams = false;
