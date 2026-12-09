import Link from "next/link";
import AllWorks from "@/components/AllWorks";
import Avatar from "@/components/Avatar";
import Logos from "@/components/Logos";
import Footer from "@/components/Footer";
import { Appear, Parallax, ParallaxMedia, ScrollShift, Ticker } from "@/components/motion";
import RotorGallery from "@/components/RotorGallery";
import WorkCard from "@/components/WorkCard";
import { site } from "@/content/site";
import { worksSorted } from "@/content/works";

export default function Home() {
  return (
    <>
      <main className="main">
        {/* Hero */}
        <section className="hero">
          <Parallax speed={90} className="hero__ticker-wrap">
            <Appear y={-320} delay={0} duration={1.5}>
              <Ticker velocity={110} className="hero__ticker">
                <h1 className="display-l">{site.name}</h1>
                <div className="ticker-dot ticker-dot--hero" />
              </Ticker>
            </Appear>
          </Parallax>
          <Appear className="hero-bottom">
            <p className="mono">{site.role}</p>
            <p className="mono" style={{ textAlign: "right" }}>
              {site.location}
            </p>
          </Appear>
        </section>

        {/* Works */}
        <Appear as="section" className="works-section">
          <div className="works-grid">
            {worksSorted.filter((w) => !w.hideOnHome).map((w, i) => (
              <WorkCard key={w.slug} work={w} priority={i < 2} />
            ))}
          </div>
        </Appear>

        {/* About */}
        <section className="about" id="about">
          <Ticker velocity={100} className="about__ticker">
            <h2 className="display-l">About</h2>
            <div className="ticker-dot ticker-dot--about" />
          </Ticker>
          <div className="about__body">
            <div className="about__image">
              {site.about.avatars.map((a) => (
                <Avatar key={a.label} className="about__avatar" photo={a.photo} alt={a.alt} bg={site.about.avatarBg} />
              ))}
            </div>
            <div className="about__info">
              <div className="about__desc">
                {site.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 12)} className="h3">
                    {p}
                  </p>
                ))}
              </div>
              <div className="experience">
                <div className="experience__title">
                  <span className="dot dot--dim" style={{ width: 6, height: 6 }} />
                  <p className="mono">Works</p>
                </div>
                {site.about.experience.map((e) => {
                  const inner = (
                    <>
                      <ScrollShift>
                        <h3 className="h3">
                          {e.company}
                          {e.slug && <span className="exp-row__arrow" aria-hidden>↗</span>}
                        </h3>
                      </ScrollShift>
                      <ScrollShift className="exp-row__meta-wrap">
                        <div className="exp-row__meta">
                          <p className="mono">{e.role}</p>
                          <p className="mono exp-row__sep">{e.year ? "/" : ""}</p>
                          <p className="mono exp-row__year">{e.year}</p>
                        </div>
                        <div className="exp-row__dots" aria-hidden>
                          <span />
                          <span />
                          <span />
                        </div>
                      </ScrollShift>
                    </>
                  );
                  return e.slug ? (
                    <Link href={`/works/${e.slug}`} className="exp-row exp-row--link hairline-top" key={e.company}>
                      {inner}
                    </Link>
                  ) : (
                    <div className="exp-row hairline-top" key={e.company}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <Logos />

        {/* Gallery */}
        <section className="gallery">
          <ParallaxMedia className="gallery__main" src={site.gallery.main.src} video={site.gallery.main.video} alt={site.gallery.main.alt} parallax={15} />
          <div className="gallery__row">
            {site.gallery.images.map((im) => (
              <div key={im.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={im.src} alt={im.alt} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </section>

        {/* 3D carousel */}
        <section className="carousel3d">
          <RotorGallery images={site.rotor} speed={30} />
        </section>

        {/* Services */}
        <section className="services">
          <div className="services__grid">
            <div className="services__title">
              <p className="mono mono--dim">What we do</p>
            </div>
            <div className="services__list">
              {site.services.map((s, i) => (
                <div key={s} className={`service hairline-top${i % 2 ? " service--dim" : ""}`}>
                  <ScrollShift className="service__inner">
                    <h3 className="h3">{s}</h3>
                    <span className="dot" />
                  </ScrollShift>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbers */}
        <section className="numbers">
          <p className="mono mono--dim numbers__mobile-title">Numbers</p>
          <ScrollShift className="numbers__grid" y={40} spring={{ stiffness: 120, damping: 26, mass: 1 }}>
            {[...site.numbers, { value: String(site.services.length), label: "Disciplines" }].map((n) => (
              <div className="num-card hairline-left" key={n.label}>
                <ScrollShift y={60} opacity={0.6}>
                  <h4 className="number">{n.value}</h4>
                </ScrollShift>
                <div className="num-card__label">
                  <span className="dot" />
                  <p className="mono">{n.label}</p>
                </div>
              </div>
            ))}
          </ScrollShift>
        </section>

        <AllWorks unfocused />
      </main>
      <Footer />
    </>
  );
}
