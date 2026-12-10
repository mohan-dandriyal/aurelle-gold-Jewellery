// Removes the red/orange fringe left by background removal on the supplied logo
// and exports optimised transparent PNG + WebP versions to /public/logos.
import sharp from "sharp";

const SRC = process.argv[2] ?? "public/main logo/logo.png";
const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
  if (a === 0) continue;
  // Gold has g/r ≳ 0.6; silver/white has b close to r. Fringe pixels are saturated red/orange.
  const ratio = g / Math.max(r, 1);
  const isFringe = r > 90 && ratio < 0.55 && b < r * 0.5;
  if (isFringe) {
    // Fade the fringe out proportionally to how red it is.
    const keep = Math.max(0, (ratio - 0.3) / 0.25);
    data[i + 3] = Math.round(a * keep * 0.6);
    // Pull colour toward antique gold so any remaining edge blends in.
    data[i + 1] = Math.round(Math.max(g, r * 0.62));
  }
}

const cleaned = sharp(data, { raw: info }).trim({ threshold: 1 });
const buf = await cleaned.png().toBuffer();
const out = sharp(buf).resize({ width: 900, withoutEnlargement: true });
await out.clone().png({ compressionLevel: 9, palette: false }).toFile("public/logos/aurelle-logo.png");
await out.clone().webp({ quality: 92, alphaQuality: 100 }).toFile("public/logos/aurelle-logo.webp");
const meta = await sharp("public/logos/aurelle-logo.webp").metadata();
console.log("logo", meta.width, meta.height);

// Square brand mark (the "A" monogram) for the favicon / app icon.
// sharp applies flatten before resize/extend, so compose in two passes.
const mark = await sharp(buf).metadata();
const markW = Math.round(mark.width * 0.335);
const square = await sharp(buf)
  .extract({ left: 0, top: 0, width: markW, height: mark.height })
  .resize(440, 440, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .extend({ top: 36, bottom: 36, left: 36, right: 36, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
await sharp(square).flatten({ background: "#0c0906" }).png().toFile("src/app/icon.png");
await sharp(square).flatten({ background: "#0c0906" }).resize(180, 180).png().toFile("src/app/apple-icon.png");
console.log("icons written");
