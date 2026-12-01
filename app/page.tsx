import AllWorks from "@/components/AllWorks";
import Footer from "@/components/Footer";
import { logos } from "@/components/Logos";
import { Appear, Parallax, ParallaxMedia, ScrollShift, Ticker } from "@/components/motion";
import RotorGallery from "@/components/RotorGallery";
import Testimonials from "@/components/Testimonials";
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
            {worksSorted.slice(0, 6).map((w, i) => (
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
              {site.about.avatars.map((a) =>
                a.src ? (
                  <ParallaxMedia key={a.label} className="about__avatar" src={a.src} alt={a.alt} parallax={15} />
                ) : (
                  <div key={a.label} className="about__avatar">
                    <div className="avatar-placeholder">
                      <p className="mono mono--dim">{a.label}</p>
                      <p className="mono mono--dim">Placeholder</p>
                    </div>
                  </div>
                ),
              )}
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
                  <p className="mono">Experience</p>
                </div>
                {site.about.experience.map((e) => (
                  <div className="exp-row hairline-top" key={e.company}>
                    <ScrollShift>
                      <h3 className="h3">{e.company}</h3>
                    </ScrollShift>
                    <ScrollShift className="exp-row__meta-wrap">
                      <div className="exp-row__meta">
                        <p className="mono">{e.role}</p>
                        <p className="mono">/</p>
                        <p className="mono">{e.year}</p>
                      </div>
                      <div className="exp-row__dots" aria-hidden>
                        <span />
                        <span />
                        <span />
                      </div>
                    </ScrollShift>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Client logos */}
        <section className="logos">
          <p className="mono">Clients &amp; partners</p>
          <Ticker velocity={100}>{logos}</Ticker>
        </section>

        {/* Gallery */}
        <section className="gallery">
          <ParallaxMedia className="gallery__main" src={site.gallery.main.src} parallax={15} />
          <div className="gallery__row">
            {site.gallery.images.map((im) => (
              <div key={im.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cover" src={im.src} alt={im.alt} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </section>

        <Testimonials items={site.testimonials} />

        {/* 3D carousel */}
        <section className="carousel3d">
          <RotorGallery images={site.rotor} speed={30} />
        </section>

        {/* Services */}
        <section className="services">
          <div className="services__grid">
            <div className="services__title">
              <p className="mono mono--dim">What i do</p>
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
            {site.numbers.map((n) => (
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

        <AllWorks video={site.allWorks.video} image={site.gallery.main.src} />
      </main>
      <Footer />
    </>
  );
}
