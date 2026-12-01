// Decides, per project cover, whether the area under the card tags is dark or light,
// so the tags can switch between dark glass (light images) and light glass (dark images).
// Runs before `next build`; writes content/tag-tones.json. Re-run after changing a cover:
//   node scripts/tag-tones.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "content/tag-tones.json");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("[tag-tones] sharp is not available, keeping the existing content/tag-tones.json");
  process.exit(0);
}

// Card geometry (app/globals.css): desktop card aspect 1.3754, tags sit in the top-left,
// 20px inset, ~30px tall, usually under 45% of the card wide.
const CARD = 1.3754;
const REGION = { x0: 0, x1: 0.45, y0: 0, y1: 0.13 }; // share of card width / height
// "dark" only when even the brighter parts under the tags are dark: the 85th percentile
// of CIE L* (0–100) must stay below this. A mean would hide a white helmet next to black asphalt.
const DARK_BELOW = 50;

const src = readFileSync(path.join(root, "content/works.ts"), "utf8");
const re = /thumbnail:\s*m\("([^"]+)",\s*(\d+),\s*(\d+)(?:,\s*\{([^}]*)\})?\)/g;

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lstar = (y) => (y > 216 / 24389 ? 116 * Math.cbrt(y) - 16 : (24389 / 27) * y);

const tones = {};
for (const [, file, , , extra = ""] of src.matchAll(re)) {
  const img = sharp(path.join(root, "public/media", file));
  const { width: w, height: h } = await img.metadata();
  const pos = /pos:\s*"(\d+)% (\d+)%"/.exec(extra);
  const [px, py] = pos ? [Number(pos[1]) / 100, Number(pos[2]) / 100] : [0.5, 0.5];

  // object-fit: cover into a 1 × (1/CARD) box, then object-position
  const H = 1 / CARD;
  const s = Math.max(1 / w, H / h);
  const ox = (w * s - 1) * px;
  const oy = (h * s - H) * py;
  const left = Math.round((REGION.x0 + ox) / s);
  const top = Math.round((REGION.y0 * H + oy) / s);
  const width = Math.round((REGION.x1 - REGION.x0) / s);
  const height = Math.round(((REGION.y1 - REGION.y0) * H) / s);

  const { data, info } = await img
    .extract({ left, top, width: Math.min(width, w - left), height: Math.min(height, h - top) })
    .resize(64)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ls = [];
  for (let i = 0; i < data.length; i += info.channels) {
    const y = 0.2126 * lin(data[i] / 255) + 0.7152 * lin(data[i + 1] / 255) + 0.0722 * lin(data[i + 2] / 255);
    ls.push(lstar(y));
  }
  ls.sort((a, b) => a - b);
  const L = ls[Math.floor(ls.length * 0.85)];
  tones[`/media/${file}`] = L < DARK_BELOW ? "dark" : "light";
  console.log(`[tag-tones] ${file}: L*85=${L.toFixed(1)} → ${tones[`/media/${file}`]}`);
}

writeFileSync(out, JSON.stringify(tones, null, 2) + "\n");
