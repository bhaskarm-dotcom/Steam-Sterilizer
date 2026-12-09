/**
 * Converts every JPG/PNG in public/images (and the video poster) to WebP.
 *
 *   node scripts/optimize-images.mjs
 *
 * - Photos: WebP quality 90. Anything narrower than MIN_PHOTO_WIDTH is
 *   upscaled with Lanczos3 + light sharpening so high-DPI screens don't fall
 *   back to the browser's blurrier bilinear scaling. (This cannot add detail
 *   the original photo doesn't have — higher-resolution photos from JB Brothers
 *   would be better.)
 * - Very large photos are capped at MAX_WIDTH.
 * - Logos/icons (PNG with transparency): lossless WebP.
 * Originals are deleted after a successful conversion (they remain in git
 * history and on the live site).
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public");
const MIN_PHOTO_WIDTH = 1000;
const MAX_WIDTH = 2400;
const LOSSLESS_DIRS = ["images/brand", "images/clients", "images/industries"];
const LOSSLESS_FILES = new Set(["images/products/batch-steam-sterilizer-plan.png"]); // line drawing
const KEEP_ORIGINAL = new Set(["images/brand/jb-icon.png", "images/brand/icon-192.png"]); // used as favicon / apple-touch icon

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png)$/i.test(entry.name)) yield full;
  }
}

let before = 0;
let after = 0;
for await (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (rel.startsWith("og/")) continue; // social preview stays JPG for compatibility
  const out = file.replace(/\.(jpe?g|png)$/i, ".webp");
  const lossless = LOSSLESS_DIRS.some((d) => rel.startsWith(d)) || LOSSLESS_FILES.has(rel);
  const img = sharp(file);
  const { width = 0 } = await img.metadata();

  let pipeline = sharp(file);
  if (!lossless && width < MIN_PHOTO_WIDTH) {
    pipeline = pipeline.resize({ width: MIN_PHOTO_WIDTH, kernel: "lanczos3" }).sharpen({ sigma: 0.6 });
  } else if (width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, kernel: "lanczos3" });
  }
  pipeline = lossless
    ? pipeline.webp({ lossless: true, effort: 6 })
    : pipeline.webp({ quality: 90, smartSubsample: true, effort: 6 });

  await pipeline.toFile(out);
  const [a, b] = await Promise.all([fs.stat(file), fs.stat(out)]);
  before += a.size;
  after += b.size;
  if (!KEEP_ORIGINAL.has(rel)) await fs.unlink(file);
  console.log(`${rel} (${width}px) -> ${path.basename(out)}  ${(a.size / 1024).toFixed(0)}KB -> ${(b.size / 1024).toFixed(0)}KB`);
}
console.log(`\nTotal: ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`);
