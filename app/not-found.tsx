import AllWorks from "@/components/AllWorks";
import Footer from "@/components/Footer";
import { WhiteButton } from "@/components/ui";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <>
      <main className="main">
        <section className="nf-hero">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <h1 className="display-l">404</h1>
            <p className="mono mono--dim nf-hero__text">Page deosn&apos;t exist, Go back to home.</p>
          </div>
          <div className="nf-buttons">
            <div>
              <WhiteButton href="/works">All works</WhiteButton>
            </div>
            <div>
              <WhiteButton href="/">Return to home</WhiteButton>
            </div>
          </div>
        </section>
        <div className="nf-all-works">
          <AllWorks image={site.allWorks.image} brightness={0.88} tall />
        </div>
      </main>
      <Footer />
    </>
  );
}
