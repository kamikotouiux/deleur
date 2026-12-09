// Downloads every /media/* file referenced in content/*.ts and app/**/*.tsx from the
// original CDN into public/media. Run once: `npm run media`. Images larger than
// 2048px are scaled down by the CDN on the way.
import { readFileSync, readdirSync, statSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "public/media");
mkdirSync(OUT, { recursive: true });

const files = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(f)) files.push(p);
  }
};
["content", "app", "components"].forEach((d) => existsSync(join(ROOT, d)) && walk(join(ROOT, d)));

const names = new Set();
for (const f of files) for (const m of readFileSync(f, "utf8").matchAll(/(?:\/media\/|["'`])([A-Za-z0-9_-]{10,}\.(?:png|jpe?g|webp|mp4|svg))/g)) names.add(m[1]);

const tasks = [...names].map(async (name) => {
  const dest = join(OUT, name);
  if (existsSync(dest)) return `skip ${name}`;
  const isVideo = name.endsWith(".mp4");
  const url = isVideo
    ? `https://framerusercontent.com/assets/${name}`
    : `https://framerusercontent.com/images/${name}?scale-down-to=2048`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  return `ok ${name}`;
});
for (const r of await Promise.allSettled(tasks)) console.log(r.status === "fulfilled" ? r.value : `FAIL ${r.reason}`);
