import { readFileSync } from "node:fs";
import path from "node:path";
import DragTicker from "./DragTicker";

/* "Clients & partners" strip: drifts on its own, can be grabbed and thrown (DragTicker). Logos are monochrome SVGs in content/logos (fill = currentColor,
   viewBox cropped to the artwork), inlined at build time so they take the text colour.
   Sizes follow an equal-area rule so wide wordmarks and compact marks look the same weight. */
const LOGOS: { file: string; name: string }[] = [
  { file: "puma", name: "Puma" },
  { file: "mcdonalds", name: "McDonald's" },
  { file: "mit", name: "MIT" },
  { file: "kfc", name: "KFC" },
  { file: "havas", name: "Havas" },
  { file: "sony", name: "Sony" },
  { file: "ministry-of-economy", name: "Ministry of Economy of Ukraine" },
  { file: "kse", name: "Kyiv School of Economics" },
  { file: "solidgate", name: "Solidgate" },
  { file: "acquire", name: "Acquire" },
  { file: "boxexchanger", name: "BoxExchanger" },
];

const AREA = 5200; // px² per logo on desktop
const MIN_H = 18;
const MAX_H = 46;

function load(file: string) {
  const svg = readFileSync(path.join(process.cwd(), "content/logos", `${file}.svg`), "utf8");
  const [, , w, h] = /viewBox="([^"]+)"/.exec(svg)![1].split(/\s+/).map(Number);
  const height = Math.round(Math.min(MAX_H, Math.max(MIN_H, Math.sqrt(AREA / (w / h)))));
  return { svg, height };
}

export default function Logos() {
  return (
    <section className="logos">
      <p className="mono">Clients &amp; partners</p>
      <DragTicker velocity={100}>
        {LOGOS.map(({ file, name }) => {
          const { svg, height } = load(file);
          return (
            <span
              key={file}
              className="logo"
              role="img"
              aria-label={name}
              style={{ ["--logo-h" as string]: `${height}px` }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          );
        })}
      </DragTicker>
    </section>
  );
}
