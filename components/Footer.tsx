import { site } from "@/content/site";
import CursorTrail from "./CursorTrail";
import { PlusIcon } from "./ui";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <CursorTrail images={site.trail} frequency={11} visibleFor={0.7} />
      <div className="footer__corners" aria-hidden>
        {(["tl", "tr", "br", "bl"] as const).map((c) => (
          <span key={c} className={`corner corner--${c}`}>
            <PlusIcon />
          </span>
        ))}
      </div>
      <div className="footer__cta">
        <div className="available">
          <span className="available__dot" />
          <p className="mono">{site.contactLabel}</p>
        </div>
        <div className="footer__links">
          {site.footerLinks.map((l) => (
            <a
              key={l.label}
              className="footer-link"
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="footer-link-text">{l.label}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="footer__socials">
        {site.socials.map((s) => (
          <a key={s.label} className="social-btn" href={s.href} target="_blank" rel="noopener noreferrer">
            <span className="mono">{s.label}</span>
          </a>
        ))}
      </div>
    </footer>
  );
}
