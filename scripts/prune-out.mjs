// Runs after `next build`. Keeps the exported site small:
//  1. deletes the original JPG/PNG files that <Img> replaced with WebP,
//  2. deletes WebP variants that no page or script refers to.
// Videos and the poster JPEGs used by <video> tags are never touched.
import { readdir, readFile, rm, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const manifest = JSON.parse(await readFile(join(root, "src", "lib", "image-manifest.json"), "utf8"));

async function walk(dir) {
  const files = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

let originals = 0;
let originalBytes = 0;
for (const key of Object.keys(manifest)) {
  const f = join(out, key);
  try {
    originalBytes += (await stat(f)).size;
    await rm(f);
    originals++;
  } catch {}
}

// Everything the site can ask for is written into the pages or scripts as text
const all = await walk(out);
let text = "";
for (const f of all) {
  if (/\.(html|txt|js|css|json)$/.test(f) && !f.includes("_opt")) text += (await readFile(f, "utf8")) + "\n";
}

let unused = 0;
let unusedBytes = 0;
for (const f of all) {
  const rel = f.slice(out.length + 1).split("\\").join("/");
  if (!rel.startsWith("_opt/")) continue;
  const stem = rel.replace(/-\d+\.webp$/, "-");
  if (text.includes(stem)) continue;
  unusedBytes += (await stat(f)).size;
  await rm(f);
  unused++;
}

const kb = (n) => Math.round(n / 1024);
console.log(`prune: ${originals} original images removed (${kb(originalBytes)} KB), ${unused} unreferenced WebP removed (${kb(unusedBytes)} KB)`);
