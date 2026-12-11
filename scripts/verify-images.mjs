/**
 * Verifies that every image referenced in data/template.json exists in public
 * and matches the dimensions recorded in public/assets/images/image-manifest.json.
 * Usage: node scripts/verify-images.mjs
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const data = JSON.parse(readFileSync(join(ROOT, "data/template.json"), "utf8"));
const manifest = JSON.parse(readFileSync(join(ROOT, "public/assets/images/image-manifest.json"), "utf8"));
const expected = new Map(manifest.images.map((i) => [i.path, i]));

const refs = new Set();
(function walk(node) {
  if (typeof node === "string") {
    if (/^\/(assets\/images|logos)\/.+\.(webp|png|jpe?g)$/i.test(node)) refs.add(node);
  } else if (node && typeof node === "object") {
    Object.values(node).forEach(walk);
  }
})(data);

let missing = 0, mismatched = 0, unlisted = 0;
for (const ref of [...refs].sort()) {
  const spec = expected.get(ref);
  const file = join(ROOT, spec?.storage === "source" ? "source" : "public", ref);
  if (!existsSync(file)) {
    console.error(`MISSING   ${ref}`);
    missing++;
    continue;
  }
  if (!spec) {
    if (!ref.startsWith("/logos/")) {
      console.warn(`UNLISTED  ${ref} (not in manifest)`);
      unlisted++;
    }
    continue;
  }
  const meta = await sharp(file).metadata();
  if (meta.width !== spec.width || meta.height !== spec.height) {
    console.error(`SIZE      ${ref} is ${meta.width}×${meta.height}, expected ${spec.width}×${spec.height}`);
    mismatched++;
  }
}
const orphans = manifest.images.filter((i) => !refs.has(i.path)).length;
console.log(`\n${refs.size} referenced images · ${missing} missing · ${mismatched} wrong size · ${unlisted} unlisted · ${orphans} manifest entries not referenced`);
if (missing || mismatched) process.exit(1);
