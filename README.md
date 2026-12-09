# deleur

Portfolio site (Next.js 16, App Router, static). Rebuilt by hand from the Framer “JAMES” layout:
same breakpoints (≥1200 / 810–1199 / ≤809), animations (appear, ticker, parallax, line-reveal text,
3D rotor, cursor image trail, magnifier text) and smooth scroll (Lenis).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
```

- Content: `content/site.ts` (home, footer, socials) and `content/works.ts` (case studies).
- Media lives in `public/media`. `npm run media` re-downloads any file referenced in the code that is missing.
- Styles: `app/globals.css` (tokens + all sections), components in `components/`.
