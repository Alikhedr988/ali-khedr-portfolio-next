// Runs before `next dev` and `next build`.
// Turns every JPG/PNG under public/{images,films,instagram} into WebP at 480, 960 and 1600 px wide
// (never larger than the original) in public/_opt/, and writes src/lib/image-manifest.json
// so <Img> knows each picture's size and which widths exist.
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const outDir = join(publicDir, "_opt");
const manifestPath = join(root, "src", "lib", "image-manifest.json");

const SOURCES = ["images", "films", "instagram"];
const TARGETS = [480, 960, 1600];
const QUALITY = 78;
// Used directly as video poster="" attributes, so they stay as JPEG and are not converted
const KEEP = new Set(["/films/alkhansa/film.jpg"]);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const manifest = {};
const wanted = new Set();
let made = 0;

for (const folder of SOURCES) {
  let files = [];
  try {
    files = await walk(join(publicDir, folder));
  } catch {
    continue;
  }
  for (const file of files.sort()) {
    const ext = extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const key = "/" + relative(publicDir, file).split("\\").join("/");
    if (KEEP.has(key)) continue;

    const meta = await sharp(file).metadata();
    const w = meta.width;
    const h = meta.height;
    const widths = Array.from(new Set([...TARGETS.filter((t) => t < w), Math.min(w, 1600)])).sort((a, b) => a - b);
    manifest[key] = [w, h, widths];

    const stem = key.slice(0, -ext.length);
    const srcTime = (await stat(file)).mtimeMs;
    for (const width of widths) {
      const outFile = join(outDir, `${stem}-${width}.webp`);
      wanted.add(outFile);
      let fresh = false;
      try {
        fresh = (await stat(outFile)).mtimeMs >= srcTime;
      } catch {}
      if (fresh) continue;
      await mkdir(dirname(outFile), { recursive: true });
      await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(outFile);
      made++;
    }
  }
}

// Drop variants whose original no longer exists
let removed = 0;
try {
  for (const f of await walk(outDir)) {
    if (!wanted.has(f)) {
      await rm(f);
      removed++;
    }
  }
} catch {}

const json = JSON.stringify(manifest, null, 1) + "\n";
let current = "";
try {
  current = await readFile(manifestPath, "utf8");
} catch {}
if (current !== json) await writeFile(manifestPath, json);

console.log(`images: ${Object.keys(manifest).length} sources, ${made} WebP files written, ${removed} stale removed`);
