import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Appear, Parallax } from "@/components/motion";
import WorkCard from "@/components/WorkCard";
import { worksSorted } from "@/content/works";

export const metadata: Metadata = { title: "All works — James Collins" };

export default function WorksPage() {
  return (
    <>
      <main className="main">
        <Appear as="section" className="works-hero">
          <Parallax speed={94} className="works-hero__title">
            <h1 className="h1">All works</h1>
          </Parallax>
          <div className="works-hero__bottom">
            <p className="mono mono--regular">Available for work</p>
            <p className="mono mono--regular">©2020-2026</p>
          </div>
        </Appear>
        <Appear as="section" className="works-list">
          <div className="works-grid">
            {worksSorted.map((w, i) => (
              <WorkCard key={w.slug} work={w} priority={i < 2} />
            ))}
          </div>
        </Appear>
      </main>
      <Footer />
    </>
  );
}
