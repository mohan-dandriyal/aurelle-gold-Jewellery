/**
 * Aurélle Jewels — interim art-plate renderer.
 *
 * Reads public/assets/images/image-manifest.json and renders every listed image as a
 * stylised SVG composition (velvet / marble / silk backgrounds, metal gradients,
 * faceted stones), encoded to WebP at the exact path and size the site expects.
 *
 * These plates are placeholders for art direction only. Replace each file with a
 * photograph generated from its `prompt` in the manifest (same path + dimensions).
 *
 * Usage: node scripts/generate-images.mjs [--force] [--only=<substring>]
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const manifest = JSON.parse(readFileSync(join(ROOT, "public/assets/images/image-manifest.json"), "utf8"));
const FORCE = process.argv.includes("--force");
const ONLY = process.argv.find((a) => a.startsWith("--only="))?.slice(7);

/* ───────────── deterministic randomness ───────────── */
function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

/* ───────────── shared defs ───────────── */
const DEFS = `
<linearGradient id="m-gold" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#6b4a1c"/><stop offset=".22" stop-color="#c99a3a"/><stop offset=".42" stop-color="#fff0b5"/>
  <stop offset=".58" stop-color="#d4af37"/><stop offset=".8" stop-color="#8a6224"/><stop offset="1" stop-color="#f3d58a"/>
</linearGradient>
<linearGradient id="m-gold-d" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#3a2810"/><stop offset=".5" stop-color="#8a6224"/><stop offset="1" stop-color="#4a3314"/>
</linearGradient>
<linearGradient id="m-silver" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#4d5157"/><stop offset=".25" stop-color="#b9bfc7"/><stop offset=".45" stop-color="#ffffff"/>
  <stop offset=".6" stop-color="#d7dce2"/><stop offset=".82" stop-color="#6e737a"/><stop offset="1" stop-color="#e9edf2"/>
</linearGradient>
<linearGradient id="m-silver-d" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#25282c"/><stop offset=".5" stop-color="#6e737a"/><stop offset="1" stop-color="#2d3035"/>
</linearGradient>
<radialGradient id="s-diamond" cx=".38" cy=".32" r=".75">
  <stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#eef5ff"/><stop offset=".72" stop-color="#9fb5d1"/><stop offset="1" stop-color="#4a5a70"/>
</radialGradient>
<radialGradient id="s-ruby" cx=".38" cy=".32" r=".78">
  <stop offset="0" stop-color="#ff9aa6"/><stop offset=".35" stop-color="#dc1f42"/><stop offset=".78" stop-color="#7a0a1c"/><stop offset="1" stop-color="#36030b"/>
</radialGradient>
<radialGradient id="s-emerald" cx=".38" cy=".32" r=".78">
  <stop offset="0" stop-color="#a6ffd8"/><stop offset=".35" stop-color="#1fa36c"/><stop offset=".78" stop-color="#0a5236"/><stop offset="1" stop-color="#02221a"/>
</radialGradient>
<radialGradient id="s-polki" cx=".4" cy=".35" r=".8">
  <stop offset="0" stop-color="#fffdf4"/><stop offset=".5" stop-color="#e4ddc6"/><stop offset="1" stop-color="#9c937b"/>
</radialGradient>
<radialGradient id="s-kundan" cx=".4" cy=".35" r=".8">
  <stop offset="0" stop-color="#fffbe6"/><stop offset=".45" stop-color="#f3e1a2"/><stop offset="1" stop-color="#b38f43"/>
</radialGradient>
<radialGradient id="s-pearl" cx=".36" cy=".3" r=".8">
  <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f1e9dd"/><stop offset=".85" stop-color="#c3b39d"/><stop offset="1" stop-color="#8f806c"/>
</radialGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5">
  <stop offset="0" stop-color="#fff6d6" stop-opacity=".9"/><stop offset=".4" stop-color="#f3d58a" stop-opacity=".25"/><stop offset="1" stop-color="#f3d58a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="shadow" cx=".5" cy=".5" r=".5">
  <stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
</radialGradient>
<filter id="blur-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
<filter id="blur-m" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur-l" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".6"/></filter>
`;

const metalId = (m) => (m === "silver" || m === "platinum" ? "m-silver" : "m-gold");
const metalDark = (m) => (m === "silver" || m === "platinum" ? "m-silver-d" : "m-gold-d");
const stoneId = (s) => (["diamond", "ruby", "emerald", "polki", "kundan", "pearl"].includes(s) ? `s-${s}` : "s-diamond");

/* ───────────── backgrounds (canvas space) ───────────── */
const PALETTE = {
  black: ["#2b2016", "#120d09", "#050302"],
  burgundy: ["#7a2a3a", "#45131d", "#14060a"],
  emerald: ["#225a49", "#123a2f", "#04110d"],
  marble: ["#2a2a2c", "#151516", "#070707"],
  silk: ["#4d3b29", "#231a12", "#0c0906"],
  ivory: ["#e6d7b8", "#bda983", "#6e5d42"],
  showroom: ["#3a2717", "#1a110a", "#060403"],
};

function background(W, H, bg, rnd, focusX) {
  const [a, b, c] = PALETTE[bg] ?? PALETTE.black;
  let s = `<radialGradient id="bg" cx="${focusX}" cy=".45" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>`;
  const big = Math.max(W, H);
  if (bg === "burgundy" || bg === "emerald" || bg === "black" || bg === "silk") {
    // soft velvet / silk folds
    const tint = bg === "silk" ? "#f3d58a" : bg === "emerald" ? "#5fb894" : bg === "burgundy" ? "#d0607a" : "#b88a44";
    const op = bg === "silk" ? 0.12 : 0.08;
    for (let i = 0; i < 6; i++) {
      const y0 = rnd() * H, y1 = rnd() * H;
      s += `<path d="M${f(-0.1 * W)} ${f(y0)} C ${f(W * 0.3)} ${f(y0 + (rnd() - 0.5) * H)}, ${f(W * 0.7)} ${f(y1 + (rnd() - 0.5) * H)}, ${f(1.1 * W)} ${f(y1)}" stroke="${tint}" stroke-opacity="${op}" stroke-width="${f(big * (0.04 + rnd() * 0.08))}" fill="none" filter="url(#blur-l)"/>`;
    }
  }
  if (bg === "marble") {
    for (let i = 0; i < 7; i++) {
      const x0 = rnd() * W, y0 = -20, x1 = rnd() * W, y1 = H + 20;
      const col = i % 3 === 0 ? "#c9a24e" : "#8b8b8f";
      s += `<path d="M${f(x0)} ${f(y0)} C ${f(rnd() * W)} ${f(H * 0.3)}, ${f(rnd() * W)} ${f(H * 0.7)}, ${f(x1)} ${f(y1)}" stroke="${col}" stroke-opacity="${i % 3 === 0 ? 0.35 : 0.18}" stroke-width="${f(1 + rnd() * 2.5)}" fill="none" filter="url(#blur-s)"/>`;
    }
  }
  if (bg === "ivory") {
    s += `<rect width="${W}" height="${H}" fill="#000" opacity=".08"/>`;
  }
  if (bg === "showroom") s += showroomScene(W, H, rnd);
  // warm bokeh
  if (bg !== "ivory") {
    for (let i = 0; i < 9; i++) {
      const r = big * (0.01 + rnd() * 0.035);
      s += `<circle cx="${f(rnd() * W)}" cy="${f(rnd() * H * 0.8)}" r="${f(r)}" fill="#f3d58a" opacity="${f(0.03 + rnd() * 0.07)}" filter="url(#blur-m)"/>`;
    }
  }
  // vignette
  s += `<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${bg === "ivory" ? 0.45 : 0.7}"/></radialGradient>
  <rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  return s;
}

function showroomScene(W, H, rnd) {
  let s = "";
  const arches = W > H ? 5 : 3;
  const aw = W / arches;
  for (let i = 0; i < arches; i++) {
    const x = i * aw + aw * 0.15, w = aw * 0.7, top = H * 0.12, bottom = H * 0.72;
    s += `<path d="M${f(x)} ${f(bottom)} V ${f(top + w / 2)} A ${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(top + w / 2)} V ${f(bottom)} Z" fill="#f3d58a" opacity=".06"/>`;
    s += `<path d="M${f(x)} ${f(bottom)} V ${f(top + w / 2)} A ${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(top + w / 2)} V ${f(bottom)}" fill="none" stroke="#b88a44" stroke-opacity=".45" stroke-width="2"/>`;
    // display case
    const cy = H * 0.6, ch = H * 0.12;
    s += `<rect x="${f(x + w * 0.1)}" y="${f(cy)}" width="${f(w * 0.8)}" height="${f(ch)}" fill="#fff" opacity=".04" stroke="#d4af37" stroke-opacity=".6" stroke-width="1.5"/>`;
    for (let k = 0; k < 4; k++) s += sparkle(x + w * (0.2 + rnd() * 0.6), cy + ch * (0.3 + rnd() * 0.4), 4 + rnd() * 6, 0.8);
    s += `<ellipse cx="${f(x + w / 2)}" cy="${f(top + w * 0.35)}" rx="${f(w * 0.25)}" ry="${f(w * 0.12)}" fill="url(#glow)" opacity=".6"/>`;
  }
  // floor & counter
  s += `<rect y="${f(H * 0.72)}" width="${W}" height="${f(H * 0.28)}" fill="#0a0705" opacity=".85"/>`;
  s += `<rect y="${f(H * 0.72)}" width="${W}" height="2" fill="#b88a44" opacity=".5"/>`;
  // chandelier
  s += `<circle cx="${f(W * 0.5)}" cy="${f(H * 0.08)}" r="${f(H * 0.12)}" fill="url(#glow)"/>`;
  return s;
}

/* ───────────── primitives (local 1000×1000 space) ───────────── */
function sparkle(x, y, s, o = 1) {
  return `<g opacity="${o}"><path d="M${f(x)} ${f(y - s)} L ${f(x + s * 0.14)} ${f(y - s * 0.14)} L ${f(x + s)} ${f(y)} L ${f(x + s * 0.14)} ${f(y + s * 0.14)} L ${f(x)} ${f(y + s)} L ${f(x - s * 0.14)} ${f(y + s * 0.14)} L ${f(x - s)} ${f(y)} L ${f(x - s * 0.14)} ${f(y - s * 0.14)} Z" fill="#fff"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.5)}" fill="#fff8e1" opacity=".5" filter="url(#blur-s)"/></g>`;
}

function gem(x, y, r, stone, shape = "round", rot = 0) {
  const id = stoneId(stone);
  const facet = stone === "pearl" ? "" : stone === "polki" ? 0.15 : 0.35;
  let body = "", facets = "";
  if (shape === "round") {
    body = `<circle r="${f(r)}" fill="url(#${id})"/>`;
    if (facet) {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        facets += `<line x1="0" y1="0" x2="${f(Math.cos(a) * r * 0.95)}" y2="${f(Math.sin(a) * r * 0.95)}"/>`;
      }
      const oct = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        return `${f(Math.cos(a) * r * 0.52)},${f(Math.sin(a) * r * 0.52)}`;
      }).join(" ");
      facets += `<polygon points="${oct}" fill="none"/>`;
    }
  } else if (shape === "pear") {
    const d = `M0 ${f(-r * 1.45)} C ${f(r * 0.95)} ${f(-r * 0.4)} ${f(r * 1.0)} ${f(r * 0.95)} 0 ${f(r * 1.0)} C ${f(-r * 1.0)} ${f(r * 0.95)} ${f(-r * 0.95)} ${f(-r * 0.4)} 0 ${f(-r * 1.45)} Z`;
    body = `<path d="${d}" fill="url(#${id})"/>`;
    if (facet) facets = `<path d="M0 ${f(-r * 1.3)} L 0 ${f(r * 0.9)} M ${f(-r * 0.7)} ${f(r * 0.2)} L ${f(r * 0.7)} ${f(r * 0.2)} M ${f(-r * 0.5)} ${f(-r * 0.4)} L 0 ${f(r * 0.9)} L ${f(r * 0.5)} ${f(-r * 0.4)}" fill="none"/>`;
  } else if (shape === "oval") {
    body = `<ellipse rx="${f(r * 0.75)}" ry="${f(r)}" fill="url(#${id})"/>`;
    if (facet) facets = `<ellipse rx="${f(r * 0.38)}" ry="${f(r * 0.52)}" fill="none"/><path d="M0 ${f(-r)} V ${f(r)} M ${f(-r * 0.75)} 0 H ${f(r * 0.75)}"/>`;
  } else if (shape === "emerald") {
    const w = r * 0.85, h = r * 1.15, c = r * 0.25;
    body = `<polygon points="${f(-w + c)},${f(-h)} ${f(w - c)},${f(-h)} ${f(w)},${f(-h + c)} ${f(w)},${f(h - c)} ${f(w - c)},${f(h)} ${f(-w + c)},${f(h)} ${f(-w)},${f(h - c)} ${f(-w)},${f(-h + c)}" fill="url(#${id})"/>`;
    facets = `<rect x="${f(-w * 0.62)}" y="${f(-h * 0.7)}" width="${f(w * 1.24)}" height="${f(h * 1.4)}" fill="none"/><rect x="${f(-w * 0.3)}" y="${f(-h * 0.42)}" width="${f(w * 0.6)}" height="${f(h * 0.84)}" fill="none"/>`;
  } else if (shape === "heart") {
    const d = `M0 ${f(r * 0.95)} C ${f(-r * 1.3)} ${f(r * 0.1)} ${f(-r * 1.0)} ${f(-r * 1.05)} 0 ${f(-r * 0.45)} C ${f(r * 1.0)} ${f(-r * 1.05)} ${f(r * 1.3)} ${f(r * 0.1)} 0 ${f(r * 0.95)} Z`;
    body = `<path d="${d}" fill="url(#${id})"/>`;
    if (facet) facets = `<path d="M0 ${f(-r * 0.45)} V ${f(r * 0.9)} M ${f(-r * 0.8)} ${f(-r * 0.2)} L 0 ${f(r * 0.9)} L ${f(r * 0.8)} ${f(-r * 0.2)}" fill="none"/>`;
  }
  const hl = `<ellipse cx="${f(-r * 0.3)}" cy="${f(-r * 0.38)}" rx="${f(r * 0.3)}" ry="${f(r * 0.17)}" fill="#fff" opacity="${stone === "pearl" ? 0.8 : 0.65}" transform="rotate(-25 ${f(-r * 0.3)} ${f(-r * 0.38)})"/>`;
  const fac = facets ? `<g stroke="#fff" stroke-opacity="${facet}" stroke-width="${f(Math.max(0.6, r * 0.05))}" fill="none">${facets}</g>` : "";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})">${body}${fac}${hl}</g>`;
}

function prongs(x, y, r, metal, n = 6) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.PI / n;
    s += `<circle cx="${f(x + Math.cos(a) * r)}" cy="${f(y + Math.sin(a) * r)}" r="${f(r * 0.13)}" fill="url(#${metalId(metal)})"/>`;
  }
  return s;
}

const quad = (p0, p1, p2, t) => ({ x: (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x, y: (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y });
const shadow = (cx, cy, rx, ry) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#shadow)"/>`;

/* ───────────── subjects ───────────── */
function ring({ style, metal, stone }) {
  const M = metalId(metal), D = metalDark(metal);
  const st = stone === "none" ? "diamond" : stone;
  const band = (cx, cy, rx, ry, w) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#${D})" stroke-width="${w}"/>
     <path d="M${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="url(#${M})" stroke-width="${w}"/>
     <path d="M${cx - rx * 0.8} ${cy + ry * 0.6} A ${rx} ${ry} 0 0 0 ${cx + rx * 0.5} ${cy + ry * 0.85}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${w * 0.15}"/>`;
  let s = shadow(500, 780, 300, 40);
  if (style === "couple") {
    s += band(400, 560, 210, 90, 34) + band(610, 600, 180, 78, 24);
    for (let i = 0; i < 9; i++) {
      const t = 0.2 + (i / 8) * 0.6, a = Math.PI * t;
      s += gem(610 - Math.cos(a) * 180, 600 + Math.sin(a) * 78, 9, "diamond");
    }
    return s + sparkle(470, 470, 26) ;
  }
  if (style === "stack") {
    s += band(500, 470, 230, 80, 16) + band(500, 560, 230, 80, 22) + band(500, 650, 230, 80, 14);
    for (let i = 0; i < 18; i++) {
      const a = Math.PI * (0.1 + (i / 17) * 0.8);
      s += `<circle cx="${f(500 - Math.cos(a) * 230)}" cy="${f(650 + Math.sin(a) * 80)}" r="7" fill="url(#${M})"/>`;
    }
    return s + sparkle(330, 520, 18) + sparkle(690, 600, 14);
  }
  if (style === "band") {
    s += band(500, 580, 250, 105, 30);
    let p = "";
    for (let i = 0; i <= 40; i++) {
      const a = Math.PI * (i / 40);
      const x = 500 - Math.cos(a) * 250, y = 580 + Math.sin(a) * 105 + Math.sin(i * 0.9) * 10;
      p += `${i ? "L" : "M"}${f(x)} ${f(y)} `;
    }
    s += `<path d="${p}" fill="none" stroke="#fff6d0" stroke-opacity=".6" stroke-width="5"/>`;
    return s + sparkle(370, 640, 22) + sparkle(640, 660, 14);
  }
  // solitaire / halo / cocktail — band with a head
  s += band(500, 610, 240, 100, 26);
  const hx = 500, hy = 470;
  // cathedral shoulders
  s += `<path d="M${hx - 140} 600 Q ${hx - 60} 560 ${hx - 40} ${hy + 30} M${hx + 140} 600 Q ${hx + 60} 560 ${hx + 40} ${hy + 30}" stroke="url(#${M})" stroke-width="16" fill="none"/>`;
  if (style === "solitaire") {
    s += `<path d="M${hx - 60} ${hy + 40} L ${hx} ${hy + 110} L ${hx + 60} ${hy + 40}" fill="url(#${M})" opacity=".9"/>`;
    s += gem(hx, hy, 78, "diamond") + prongs(hx, hy, 80, metal, 6);
    return s + sparkle(hx - 40, hy - 50, 40) + sparkle(hx + 70, hy + 20, 20);
  }
  if (style === "halo") {
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      s += gem(hx + Math.cos(a) * 88, hy + Math.sin(a) * 88, 14, "diamond");
    }
    s += `<circle cx="${hx}" cy="${hy}" r="102" fill="none" stroke="url(#${M})" stroke-width="6"/>`;
    s += gem(hx, hy, 66, "diamond") + prongs(hx, hy, 66, metal, 4);
    for (let i = 0; i < 6; i++) s += gem(hx - 200 + i * 14, 590 + i * 4, 7, "diamond") + gem(hx + 200 - i * 14, 590 + i * 4, 7, "diamond");
    return s + sparkle(hx - 50, hy - 60, 36) + sparkle(hx + 90, hy - 20, 18);
  }
  // cocktail: big coloured stone in diamond halo
  const shape = st === "emerald" ? "emerald" : "oval";
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    s += gem(hx + Math.cos(a) * 96, hy + Math.sin(a) * 118, 12, "diamond");
  }
  if (shape === "emerald") {
    s += gem(hx - 128, hy, 26, "diamond", "emerald") + gem(hx + 128, hy, 26, "diamond", "emerald");
  }
  s += gem(hx, hy, 92, st, shape) + prongs(hx, hy, 92, metal, 4);
  return s + sparkle(hx - 40, hy - 70, 34) + sparkle(hx + 100, hy + 40, 16);
}

function necklace({ style, metal, stone }, rnd, opts = {}) {
  const M = metalId(metal);
  const st = stone === "none" ? "diamond" : stone === "mixed" ? "ruby" : stone;
  const top = opts.top ?? 230, left = opts.left ?? 150, right = opts.right ?? 850;
  const depth = { collar: 330, riviere: 380, choker: 230, haar: 520, bib: 330, line: 420, layered: 330 }[style] ?? 330;
  const p0 = { x: left, y: top }, p2 = { x: right, y: top }, p1 = { x: 500, y: top + depth * 2 };
  const along = (n, from = 0.05, to = 0.95, fn) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const t = from + ((to - from) * i) / (n - 1);
      const p = quad(p0, p1, p2, t);
      s += fn(p, t, i);
    }
    return s;
  };
  const chain = (w = 4, pp1 = p1) => `<path d="M${p0.x} ${p0.y} Q ${pp1.x} ${pp1.y} ${p2.x} ${p2.y}" fill="none" stroke="url(#${M})" stroke-width="${w}"/>`;
  let s = opts.noShadow ? "" : shadow(500, top + depth + 140, 360, 50);

  if (style === "riviere") {
    s += chain(3);
    s += along(25, 0.04, 0.96, (p, t) => {
      const r = 10 + (1 - Math.abs(t - 0.5) * 2) * 18;
      return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(r + 3)}" fill="url(#${M})"/>` + gem(p.x, p.y, r, "diamond");
    });
    return s + sparkle(500, top + depth - 10, 40) + sparkle(380, top + depth - 50, 20);
  }
  if (style === "line") {
    s += chain(2.5);
    const b = quad(p0, p1, p2, 0.5);
    s += `<rect x="${f(b.x - 70)}" y="${f(b.y - 10)}" width="140" height="22" rx="11" fill="url(#${M})"/>`;
    for (let i = 0; i < 7; i++) s += gem(b.x - 54 + i * 18, b.y + 1, 7.5, "diamond");
    return s + sparkle(b.x + 10, b.y - 30, 30);
  }
  if (style === "layered") {
    for (const [d, w] of [[0.75, 2.5], [1, 3.5], [1.3, 2]]) {
      const pp1 = { x: 500, y: top + depth * 2 * d };
      s += chain(w, pp1);
      const b = quad(p0, pp1, p2, 0.5);
      s += d === 1 ? `<circle cx="${f(b.x)}" cy="${f(b.y + 18)}" r="18" fill="url(#${M})"/>` : d > 1 ? gem(b.x, b.y + 16, 14, stone === "pearl" ? "pearl" : "diamond") : "";
    }
    return s + sparkle(560, top + depth + 40, 22);
  }
  if (style === "haar") {
    s += chain(5);
    s += along(23, 0.06, 0.94, (p, t, i) => (i === 11 ? "" : `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="19" fill="url(#${M})"/><circle cx="${f(p.x)}" cy="${f(p.y)}" r="12" fill="none" stroke="#5e3f14" stroke-opacity=".6" stroke-width="2"/>`));
    const b = quad(p0, p1, p2, 0.5);
    s += pendantBody({ style: "lotus", metal, stone: st }, b.x, b.y + 40, 0.75);
    return s + sparkle(b.x - 30, b.y - 10, 30);
  }
  if (style === "choker") {
    const rows = [0, 34, 68];
    for (const dy of rows) {
      const pp0 = { x: left + 10, y: top + dy }, pp2 = { x: right - 10, y: top + dy }, pp1b = { x: 500, y: top + dy + depth * 2 };
      s += `<path d="M${pp0.x} ${pp0.y} Q ${pp1b.x} ${pp1b.y} ${pp2.x} ${pp2.y}" fill="none" stroke="url(#${M})" stroke-width="30"/>`;
      for (let i = 0; i < 17; i++) {
        const t = 0.08 + (0.84 * i) / 16, p = quad(pp0, pp1b, pp2, t);
        s += gem(p.x, p.y, 12, dy === 34 ? (st === "polki" ? "polki" : "kundan") : "polki");
      }
    }
    s += along(15, 0.12, 0.88, (p) => {
      const y = p.y + 105;
      return `<line x1="${f(p.x)}" y1="${f(p.y + 80)}" x2="${f(p.x)}" y2="${f(y - 10)}" stroke="url(#${M})" stroke-width="2"/>` + gem(p.x, y, 11, "emerald");
    });
    return s + sparkle(470, top + depth + 40, 30);
  }
  // collar / bib
  const rows = style === "bib" ? [0, 46, 92, 138] : [0, 44];
  rows.forEach((dy, ri) => {
    const pp0 = { x: left + dy * 0.6, y: top + dy }, pp2 = { x: right - dy * 0.6, y: top + dy }, pp1b = { x: 500, y: top + dy + depth * 2 };
    s += `<path d="M${pp0.x} ${pp0.y} Q ${pp1b.x} ${pp1b.y} ${pp2.x} ${pp2.y}" fill="none" stroke="url(#${M})" stroke-width="${style === "bib" ? 20 : 26}"/>`;
    const n = 19 - ri * 2;
    for (let i = 0; i < n; i++) {
      const t = 0.07 + (0.86 * i) / (n - 1), p = quad(pp0, pp1b, pp2, t);
      const centre = Math.abs(t - 0.5) < 0.12;
      const useColour = style === "bib" ? i % 2 === 0 : centre && ri === 0;
      s += gem(p.x, p.y, style === "bib" ? (useColour ? 17 : 10) : 12, useColour ? st : "diamond", useColour && style === "bib" ? "oval" : "round");
    }
  });
  const last = rows[rows.length - 1];
  const lp0 = { x: left + last * 0.6, y: top + last }, lp2 = { x: right - last * 0.6, y: top + last }, lp1 = { x: 500, y: top + last + depth * 2 };
  for (let i = 0; i < 13; i++) {
    const t = 0.18 + (0.64 * i) / 12, p = quad(lp0, lp1, lp2, t);
    const len = 40 + (1 - Math.abs(t - 0.5) * 2) * 50;
    s += `<line x1="${f(p.x)}" y1="${f(p.y + 10)}" x2="${f(p.x)}" y2="${f(p.y + len)}" stroke="url(#${M})" stroke-width="2.5"/>` + gem(p.x, p.y + len + 14, 13, st, "pear");
  }
  const c = quad(lp0, lp1, lp2, 0.5);
  s += `<circle cx="${f(c.x)}" cy="${f(c.y + 10)}" r="40" fill="url(#${M})"/>` + gem(c.x, c.y + 10, 30, st, style === "bib" ? "emerald" : "round");
  return s + sparkle(c.x - 40, c.y - 20, 36) + sparkle(300, top + 120, 18);
}

function earringOne({ style, metal, stone }, x, y, sc = 1) {
  const M = metalId(metal);
  const st = stone === "none" ? "diamond" : stone === "mixed" ? "ruby" : stone;
  let s = `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">`;
  if (style === "stud") {
    s += gem(0, 0, 62, "diamond") + prongs(0, 0, 64, metal, 4) + sparkle(-24, -30, 30);
  } else if (style === "hoop") {
    s += `<path d="M0 -150 C 130 -150 150 60 0 150 C -60 150 -95 60 -95 0 C -95 -80 -55 -150 0 -150 Z M0 -128 C -40 -128 -66 -70 -66 0 C -66 55 -40 124 0 124 C 110 60 95 -128 0 -128 Z" fill="url(#${M})" fill-rule="evenodd"/>`;
    s += `<path d="M30 -130 C 110 -100 120 40 40 120" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="6"/>`;
  } else if (style === "pearl") {
    s += `<rect x="-5" y="-150" width="10" height="130" rx="5" fill="url(#${M})"/><circle cy="-150" r="12" fill="url(#${M})"/>` + gem(0, 20, 52, "pearl");
  } else if (style === "jhumka") {
    s += `<circle cy="-150" r="36" fill="url(#${M})"/>` + gem(0, -150, 22, st) + `<line x1="0" y1="-112" x2="0" y2="-70" stroke="url(#${M})" stroke-width="5"/>`;
    s += `<path d="M-95 60 C -95 -40 -50 -75 0 -75 C 50 -75 95 -40 95 60 Z" fill="url(#${M})"/>`;
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) s += `<circle cx="${f(-70 + i * 17.5)}" cy="${f(-35 + r * 24)}" r="3.4" fill="#fff4c8" opacity=".55"/>`;
    s += `<rect x="-100" y="55" width="200" height="12" rx="6" fill="url(#${M})"/>`;
    for (let i = 0; i < 11; i++) s += `<line x1="${f(-90 + i * 18)}" y1="67" x2="${f(-90 + i * 18)}" y2="100" stroke="url(#${M})" stroke-width="2"/><circle cx="${f(-90 + i * 18)}" cy="106" r="8" fill="url(#${M})"/>`;
    s += gem(0, 20, 14, st);
  } else if (style === "chandbali") {
    s += `<circle cy="-150" r="30" fill="url(#${M})"/>` + gem(0, -150, 18, "kundan");
    s += `<path d="M-120 -60 C -120 60 120 60 120 -60 C 70 -10 -70 -10 -120 -60 Z" fill="url(#${M})"/>`;
    for (let i = 0; i < 7; i++) s += gem(-75 + i * 25, 2 + Math.sin((i / 6) * Math.PI) * 18, 10, i % 2 ? "kundan" : "ruby");
    for (let i = 0; i < 13; i++) {
      const a = Math.PI * (0.05 + (i / 12) * 0.9);
      s += gem(-Math.cos(a) * 118, 0 + Math.sin(a) * 62, 7.5, "pearl");
    }
  } else if (style === "chandelier") {
    s += gem(0, -160, 22, "diamond") + `<line x1="0" y1="-138" x2="0" y2="-110" stroke="url(#${M})" stroke-width="3"/>`;
    for (let i = -1; i <= 1; i++) s += gem(i * 46, -88, 15, "diamond");
    s += `<path d="M-60 -70 Q 0 -30 60 -70" stroke="url(#${M})" stroke-width="3" fill="none"/>`;
    for (let i = -2; i <= 2; i++) s += `<line x1="${i * 36}" y1="-50" x2="${i * 36}" y2="${10 + (2 - Math.abs(i)) * 25}" stroke="url(#${M})" stroke-width="2"/>` + gem(i * 36, 40 + (2 - Math.abs(i)) * 25, 18, st === "diamond" ? "emerald" : st, "pear");
  } else {
    // drop: floral top, articulated line, pear drop + fringe
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      s += gem(Math.cos(a) * 30, -150 + Math.sin(a) * 30, 15, "diamond");
    }
    s += gem(0, -150, 17, st);
    s += `<line x1="0" y1="-118" x2="0" y2="-20" stroke="url(#${M})" stroke-width="3"/>`;
    for (let i = 0; i < 4; i++) s += gem(0, -100 + i * 24, 9, "diamond");
    s += `<path d="M-60 -10 Q 0 30 60 -10" stroke="url(#${M})" stroke-width="6" fill="none"/>`;
    for (let i = -2; i <= 2; i++) s += gem(i * 28, 30 + (2 - Math.abs(i)) * 12, 9, "diamond");
    s += gem(0, 105, 40, st, "pear") + `<path d="M-30 52 Q 0 40 30 52" stroke="url(#${M})" stroke-width="6" fill="none"/>`;
    s += sparkle(-20, -170, 22);
  }
  return s + "</g>";
}

function earrings(motif) {
  return shadow(500, 820, 320, 40) + earringOne(motif, 330, 470, 1.15) + earringOne(motif, 670, 470, 1.15) + sparkle(330, 360, 24) + sparkle(700, 560, 16);
}

function pendantBody({ style, metal, stone }, x, y, sc = 1) {
  const M = metalId(metal);
  const st = stone === "none" ? "diamond" : stone === "mixed" ? "ruby" : stone;
  let s = `<g transform="translate(${f(x)} ${f(y)}) scale(${sc})">`;
  if (style === "teardrop") {
    s += `<path d="M0 -120 C 90 -30 95 90 0 100 C -95 90 -90 -30 0 -120 Z" fill="none" stroke="url(#${M})" stroke-width="12"/>`;
    for (let i = 0; i < 22; i++) {
      const t = i / 22, a = t * Math.PI * 2;
      const px = Math.sin(a) * 78 * (0.55 + 0.45 * Math.sin(a / 2 + Math.PI / 2) ** 0), py = -10 - Math.cos(a) * 95 + (Math.cos(a) < 0 ? 10 : 0);
      s += gem(px * 0.95, py * 0.92 + 4, 7.5, "diamond");
    }
    s += gem(0, 12, 46, st === "diamond" ? "diamond" : st, "pear");
  } else if (style === "lotus") {
    for (const [rot, sc2] of [[-60, 0.8], [-30, 0.92], [0, 1], [30, 0.92], [60, 0.8]]) {
      s += `<path d="M0 40 C -40 0 -30 -70 0 -110 C 30 -70 40 0 0 40 Z" transform="rotate(${rot} 0 40) scale(${sc2})" fill="url(#${M})" stroke="#5e3f14" stroke-opacity=".5" stroke-width="2"/>`;
    }
    s += `<path d="M-90 40 Q 0 80 90 40" stroke="url(#${M})" stroke-width="10" fill="none"/>` + gem(0, 0, 22, st);
  } else if (style === "heart") {
    for (let i = 0; i < 20; i++) {
      const t = (i / 20) * Math.PI * 2;
      const hx = 16 * Math.sin(t) ** 3, hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      s += gem(hx * 5.2, hy * 5.2, 7, "diamond");
    }
    s += gem(0, 6, 60, st, "heart");
  } else if (style === "oval") {
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      s += gem(Math.cos(a) * 62, Math.sin(a) * 84, 9, "diamond");
    }
    s += gem(0, 0, 66, st, "oval") + prongs(0, 0, 62, metal, 4);
  } else if (style === "bar") {
    s += `<rect x="-16" y="-110" width="32" height="220" rx="16" fill="url(#${M})"/>` + gem(0, -50, 11, "diamond");
  } else if (style === "moon") {
    s += `<path d="M30 -110 A 110 110 0 1 0 30 110 A 85 85 0 1 1 30 -110 Z" fill="url(#${M})"/>`;
  }
  s += `<circle cy="${style === "bar" ? -122 : style === "oval" ? -96 : -128}" r="10" fill="none" stroke="url(#${M})" stroke-width="5"/>`;
  return s + "</g>";
}

function pendant(motif) {
  const M = metalId(motif.metal);
  let s = shadow(500, 860, 260, 40);
  s += `<path d="M180 40 Q 300 320 500 ${motif.style === "bar" ? 368 : 362} Q 700 320 820 40" fill="none" stroke="url(#${M})" stroke-width="3"/>`;
  s += pendantBody(motif, 500, motif.style === "bar" ? 500 : 520, 1.75);
  return s + sparkle(470, 440, 36) + sparkle(620, 620, 18);
}

function bracelet({ style, metal, stone }) {
  const M = metalId(metal), D = metalDark(metal);
  const st = stone === "none" ? "diamond" : stone;
  const cx = 500, cy = 540, rx = 330, ry = 150;
  let s = shadow(500, 760, 380, 50);
  const pt = (a) => ({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  if (style === "cuff") {
    s += `<path d="M${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx * 0.85} ${cy - ry * 0.5}" fill="none" stroke="url(#${D})" stroke-width="80"/>`;
    s += `<path d="M${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="url(#${M})" stroke-width="80"/>`;
    s += `<path d="M${cx - rx + 30} ${cy + 40} A ${rx} ${ry} 0 0 0 ${cx + rx - 40} ${cy + 30}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="10"/>`;
    return s + sparkle(400, 690, 30);
  }
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#${D})" stroke-width="${style === "chain" ? 26 : 8}"/>`;
  const n = style === "tennis" ? 46 : style === "chain" ? 30 : style === "floral" ? 12 : 8;
  // back half first, then front half for depth
  const items = [];
  for (let i = 0; i < n; i++) items.push((i / n) * Math.PI * 2);
  items.sort((a, b) => Math.sin(a) - Math.sin(b));
  for (const a of items) {
    const p = pt(a), depth = 0.55 + 0.45 * ((Math.sin(a) + 1) / 2);
    if (style === "tennis") s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(16 * depth)}" fill="url(#${M})"/>` + gem(p.x, p.y, 13 * depth, "diamond");
    else if (style === "chain") s += `<ellipse cx="${f(p.x)}" cy="${f(p.y)}" rx="${f(30 * depth)}" ry="${f(19 * depth)}" fill="none" stroke="url(#${M})" stroke-width="${f(11 * depth)}" transform="rotate(${f((a * 180) / Math.PI + 90)} ${f(p.x)} ${f(p.y)})"/>`;
    else if (style === "floral") {
      for (let k = 0; k < 6; k++) {
        const b = (k / 6) * Math.PI * 2;
        s += gem(p.x + Math.cos(b) * 20 * depth, p.y + Math.sin(b) * 20 * depth, 10 * depth, "diamond");
      }
      s += gem(p.x, p.y, 11 * depth, st === "diamond" ? "diamond" : st);
    } else s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(17 * depth)}" fill="url(#${M})"/>` + gem(p.x, p.y, 12 * depth, "diamond");
  }
  if (style !== "chain") s += `<path d="M${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="url(#${M})" stroke-width="3" opacity=".7"/>`;
  return s + sparkle(420, 690, 34) + sparkle(700, 650, 18);
}

function bangle({ style, metal, stone }) {
  const M = metalId(metal), D = metalDark(metal);
  const st = stone === "none" ? "diamond" : stone;
  let s = shadow(500, 800, 400, 50);
  const one = (cx, cy, rx, ry, w, deco) => {
    let g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#${D})" stroke-width="${w}"/>`;
    g += `<path d="M${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="url(#${M})" stroke-width="${w}"/>`;
    if (deco === "carve") for (let i = 0; i < 26; i++) {
      const a = Math.PI * (0.04 + (i / 25) * 0.92);
      const x = cx - Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      g += `<path d="M${f(x)} ${f(y - w * 0.35)} q 6 ${f(w * 0.35)} 0 ${f(w * 0.7)}" stroke="#5e3f14" stroke-opacity=".55" stroke-width="2.5" fill="none"/>`;
    }
    if (deco === "stones" || deco === "polki" || deco === "ruby") for (let i = 0; i < 16; i++) {
      const a = Math.PI * (0.06 + (i / 15) * 0.88);
      const x = cx - Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      g += gem(x, y, w * (deco === "ruby" ? 0.18 : 0.3), deco === "polki" ? "polki" : deco === "ruby" ? st : "diamond");
    }
    if (deco === "polki") for (let i = 0; i < 30; i++) {
      const a = Math.PI * (0.03 + (i / 29) * 0.94);
      g += `<circle cx="${f(cx - Math.cos(a) * rx)}" cy="${f(cy + Math.sin(a) * ry + w * 0.48)}" r="5" fill="url(#s-emerald)"/>`;
    }
    g += `<path d="M${cx - rx * 0.85} ${cy + ry * 0.45} A ${rx} ${ry} 0 0 0 ${cx + rx * 0.2} ${cy + ry * 0.98}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${w * 0.12}"/>`;
    return g;
  };
  if (style === "kada") return s + one(430, 500, 260, 120, 70, "carve") + one(570, 600, 260, 120, 70, "ruby") + sparkle(380, 640, 30);
  if (style === "polki") return s + one(440, 480, 260, 115, 64, "polki") + one(560, 610, 260, 115, 64, "polki") + sparkle(470, 630, 30);
  if (style === "eternity") return s + one(500, 540, 300, 135, 34, "stones") + sparkle(420, 660, 34) + sparkle(680, 640, 18);
  if (style === "stack") return s + one(500, 400, 280, 110, 26, "carve") + one(500, 480, 280, 110, 20, null) + one(500, 560, 280, 110, 30, "carve") + one(500, 640, 280, 110, 18, null) + sparkle(380, 720, 26);
  // open bangle with diamond terminals
  s += `<path d="M${500 - 300} 540 A 300 135 0 1 0 ${500 + 260} ${540 - 70}" fill="none" stroke="url(#${D})" stroke-width="30"/>`;
  s += `<path d="M${500 - 300} 540 A 300 135 0 0 0 ${500 + 300} 540" fill="none" stroke="url(#${M})" stroke-width="30"/>`;
  s += gem(500 + 262, 540 - 66, 26, "diamond") + gem(500 + 300, 540 - 8, 26, "diamond");
  return s + sparkle(760, 450, 34);
}

function bust(motif, rnd) {
  const { style, metal, stone } = motif;
  const M = metalId(metal);
  const garment = { bridal: ["#7a1f2e", "#3a0c14"], heritage: ["#1d5a46", "#0a241c"], signature: ["#d9ccb5", "#6b5e4a"], contemporary: ["#1a1714", "#050404"] }[style] ?? ["#1a1714", "#050404"];
  let s = `<radialGradient id="skin" cx=".55" cy=".3" r=".8"><stop offset="0" stop-color="#7a4f36"/><stop offset=".45" stop-color="#4a2e1f"/><stop offset="1" stop-color="#1c110b"/></radialGradient>
  <linearGradient id="garment" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${garment[0]}"/><stop offset="1" stop-color="${garment[1]}"/></linearGradient>
  <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a120c"/><stop offset="1" stop-color="#050302"/></linearGradient>`;
  // hair behind
  s += `<ellipse cx="505" cy="240" rx="165" ry="190" fill="url(#hair)"/><circle cx="380" cy="300" r="85" fill="url(#hair)"/>`;
  // neck & shoulders
  s += `<path d="M445 330 C 450 420 440 480 410 520 C 300 560 120 590 40 700 L 0 1000 L 1000 1000 L 960 700 C 880 590 700 560 600 520 C 570 480 560 420 565 330 Z" fill="url(#skin)"/>`;
  // head
  s += `<ellipse cx="505" cy="250" rx="112" ry="142" fill="url(#skin)" transform="rotate(-6 505 250)"/>`;
  // hair top / parting
  s += `<path d="M395 245 C 390 130 450 95 505 95 C 580 95 625 140 618 240 C 600 170 560 140 505 140 C 450 140 410 175 395 245 Z" fill="url(#hair)"/>`;
  // face features in soft light: brows, closed eyes, lips
  s += `<path d="M450 225 q 22 -10 42 0 M522 222 q 22 -10 42 0" stroke="#1a0f09" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
  s += `<path d="M455 248 q 18 8 34 0 M527 246 q 18 8 34 0" stroke="#1a0f09" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"/>`;
  s += `<path d="M505 262 q -6 30 2 42 q 8 2 12 -2" stroke="#2a1810" stroke-width="3" fill="none" opacity=".6"/>`;
  s += `<path d="M478 338 q 30 -14 58 0 q -28 22 -58 0 Z" fill="#7a2a2e" opacity=".85"/>`;
  // rim light
  s += `<path d="M612 210 C 625 300 600 360 565 390" stroke="#f3d58a" stroke-opacity=".35" stroke-width="5" fill="none" filter="url(#blur-s)"/>`;
  s += `<path d="M600 520 C 720 560 880 590 960 700" stroke="#f3d58a" stroke-opacity=".25" stroke-width="6" fill="none" filter="url(#blur-s)"/>`;
  // garment neckline
  if (style === "contemporary") {
    s += `<path d="M0 1000 L 30 760 C 250 700 380 820 505 820 C 640 820 760 700 975 760 L 1000 1000 Z" fill="url(#garment)"/>`;
  } else {
    s += `<path d="M0 1000 L 40 700 C 160 640 300 640 360 640 C 420 760 590 760 650 640 C 720 640 860 640 960 700 L 1000 1000 Z" fill="url(#garment)"/>`;
    s += `<path d="M360 640 C 420 760 590 760 650 640" stroke="url(#${M})" stroke-width="10" fill="none"/>`;
    for (let i = 0; i < 26; i++) s += `<circle cx="${f(60 + rnd() * 880)}" cy="${f(760 + rnd() * 230)}" r="${f(2 + rnd() * 3)}" fill="#f3d58a" opacity="${f(0.25 + rnd() * 0.4)}"/>`;
  }
  // veil / drape
  if (style === "bridal") {
    s += `<path d="M380 120 C 470 40 600 50 660 140 C 720 260 760 480 900 640 L 990 1000 L 860 1000 C 760 760 700 520 640 300 C 600 170 470 130 400 200 C 330 300 290 480 180 640 L 60 1000 L 0 1000 L 0 820 C 150 640 260 330 380 120 Z" fill="#8a1f33" opacity=".55"/>`;
    s += `<path d="M380 120 C 470 40 600 50 660 140 C 720 260 760 480 900 640 L 990 1000" stroke="url(#${M})" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/>`;
  }
  if (style === "heritage") {
    s += `<path d="M560 520 C 700 580 820 700 1000 760 L 1000 1000 L 640 1000 C 700 860 640 700 560 600 Z" fill="#1d6a52" opacity=".75"/>`;
    s += `<path d="M560 520 C 700 580 820 700 1000 760" stroke="url(#${M})" stroke-width="8" fill="none"/>`;
  }
  // jewellery
  const neckStyle = style === "contemporary" ? (metal === "silver" ? "layered" : stone === "none" ? "line" : "riviere") : style === "heritage" ? "choker" : style === "signature" ? "bib" : "collar";
  const neckStone = stone === "none" ? "diamond" : stone;
  const k = 0.36;
  s += `<g transform="translate(${f(505 - 500 * k)} ${f(492 - 230 * k)}) scale(${k})">${necklace({ style: neckStyle, metal, stone: neckStone }, rnd, { noShadow: true })}</g>`;
  const earStyle = style === "heritage" ? "jhumka" : style === "signature" ? "chandelier" : style === "contemporary" ? (stone === "none" ? "hoop" : "stud") : "drop";
  s += earringOne({ style: earStyle, metal, stone: neckStone }, 394, 352, 0.4) + earringOne({ style: earStyle, metal, stone: neckStone }, 616, 352, 0.4);
  if (style === "bridal" || style === "heritage") {
    s += `<path d="M505 98 V 165" stroke="url(#${M})" stroke-width="3"/>` + gem(505, 178, 14, neckStone === "polki" ? "polki" : "ruby", "pear") + `<circle cx="505" cy="162" r="9" fill="url(#${M})"/>`;
  }
  return s + sparkle(560, 600, 30) + sparkle(420, 470, 16);
}

function flatlay(motif, rnd) {
  const st = motif.stone === "mixed" ? "emerald" : motif.stone;
  return (
    `<g transform="translate(40 -40) scale(.95)">${necklace({ style: "collar", metal: motif.metal, stone: st }, rnd, { noShadow: true })}</g>` +
    earringOne({ style: "drop", metal: motif.metal, stone: st }, 170, 760, 0.62) +
    earringOne({ style: "drop", metal: motif.metal, stone: st }, 300, 790, 0.62) +
    `<g transform="translate(560 520) scale(.45)">${ring({ style: "cocktail", metal: motif.metal, stone: st }, rnd)}</g>`
  );
}

function artisan(motif, rnd) {
  const M = metalId(motif.metal);
  let s = `<radialGradient id="lamp" cx=".35" cy=".1" r=".7"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>
  <rect x="-500" y="-200" width="2000" height="1400" fill="url(#lamp)"/>`;
  // wooden bench pin
  s += `<path d="M120 700 L 880 700 L 820 1000 L 180 1000 Z" fill="#4a2f1b"/><path d="M120 700 L 880 700" stroke="#8a5a33" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) s += `<path d="M${180 + i * 85} 710 Q ${210 + i * 85} 850 ${200 + i * 80} 1000" stroke="#2c1b0f" stroke-opacity=".5" stroke-width="2" fill="none"/>`;
  // ring clamp & ring
  s += `<path d="M430 700 L 470 470 L 530 470 L 570 700 Z" fill="#6a4426"/><path d="M470 470 L 530 470" stroke="#a87346" stroke-width="5"/>`;
  s += `<g transform="translate(500 400) scale(.45) translate(-500 -560)">${ring({ style: "solitaire", metal: motif.metal, stone: motif.stone === "none" ? "diamond" : motif.stone }, rnd)}</g>`;
  // tweezers & file
  s += `<path d="M640 650 L 860 520 M 650 662 L 868 532" stroke="url(#${metalId("silver")})" stroke-width="8" stroke-linecap="round"/>`;
  s += `<rect x="150" y="640" width="260" height="18" rx="4" fill="url(#${metalId("silver")})" transform="rotate(-12 280 650)"/>`;
  // loupe
  s += `<circle cx="760" cy="300" r="70" fill="#d8e8ff" fill-opacity=".08" stroke="url(#${M})" stroke-width="12"/><circle cx="740" cy="280" r="20" fill="#fff" opacity=".2"/>`;
  return s + sparkle(500, 330, 36);
}

function tools(motif) {
  const S = metalId("silver"), M = metalId(motif.metal);
  let s = `<rect x="60" y="120" width="880" height="760" rx="30" fill="#3a2414" opacity=".85"/><rect x="60" y="120" width="880" height="760" rx="30" fill="none" stroke="#b88a44" stroke-opacity=".4" stroke-width="3"/>`;
  s += `<path d="M180 260 C 260 330 300 420 300 600 M 220 240 C 320 320 330 420 330 600" stroke="url(#${S})" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M300 600 L 290 760 M 330 600 L 350 760" stroke="#5a2a20" stroke-width="30" stroke-linecap="round"/>`;
  s += `<path d="M450 220 L 470 780 M 478 220 L 470 780" stroke="url(#${S})" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M600 200 L 640 780" stroke="url(#${S})" stroke-width="24" stroke-linecap="round"/><path d="M640 780 L 650 840" stroke="#4a2f1b" stroke-width="34" stroke-linecap="round"/>`;
  s += `<path d="M760 220 L 800 220 L 830 760 L 730 760 Z" fill="url(#${S})"/>`;
  s += `<circle cx="790" cy="300" r="46" fill="none" stroke="url(#${M})" stroke-width="14"/>`;
  return s + sparkle(790, 255, 26) + sparkle(470, 240, 16);
}

function sketch() {
  const ink = "#3a2a1a";
  let s = `<rect x="90" y="90" width="820" height="820" fill="#f4ead6" opacity=".9" transform="rotate(-3 500 500)"/>`;
  s += `<g transform="rotate(-3 500 500)" stroke="${ink}" fill="none" stroke-width="2.2" opacity=".85">`;
  s += `<path d="M220 260 Q 500 760 780 260"/><path d="M240 290 Q 500 720 760 290" stroke-dasharray="6 6"/>`;
  for (let i = 0; i < 13; i++) {
    const t = 0.1 + (i / 12) * 0.8, p = quad({ x: 220, y: 260 }, { x: 500, y: 760 }, { x: 780, y: 260 }, t);
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="12"/><path d="M${f(p.x)} ${f(p.y + 12)} v 30"/><path d="M${f(p.x)} ${f(p.y + 42)} m -9 0 q 9 26 18 0 q -9 -14 -18 0"/>`;
  }
  s += `<circle cx="500" cy="540" r="40"/><circle cx="500" cy="540" r="26"/>`;
  s += `<path d="M150 820 H 520 M150 845 H 440" stroke-width="1.4" opacity=".6"/></g>`;
  // gouache gold accents
  for (let i = 0; i < 7; i++) {
    const t = 0.2 + (i / 6) * 0.6, p = quad({ x: 220, y: 260 }, { x: 500, y: 760 }, { x: 780, y: 260 }, t);
    s += `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="10" fill="url(#m-gold)" opacity=".9" transform="rotate(-3 500 500)"/>`;
  }
  s += `<circle cx="497" cy="525" r="24" fill="url(#s-emerald)" opacity=".9"/>`;
  // pencil
  s += `<g transform="rotate(32 760 760)"><rect x="560" y="740" width="380" height="26" fill="#2f4f3f"/><path d="M560 740 L 520 753 L 560 766 Z" fill="#e2c18e"/><rect x="930" y="740" width="30" height="26" fill="url(#m-gold)"/></g>`;
  return s;
}

function gemCloseUp(motif) {
  const st = motif.stone === "mixed" || motif.stone === "none" ? "diamond" : motif.stone;
  let s = `<circle cx="500" cy="500" r="330" fill="url(#glow)" opacity=".5"/>`;
  if (st === "diamond") {
    s += `<circle cx="500" cy="500" r="280" fill="url(#s-diamond)"/>`;
    // star facets
    let g = "";
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2, b = ((i + 0.5) / 16) * Math.PI * 2;
      g += `<path d="M500 500 L ${f(500 + Math.cos(a) * 280)} ${f(500 + Math.sin(a) * 280)} M ${f(500 + Math.cos(a) * 150)} ${f(500 + Math.sin(a) * 150)} L ${f(500 + Math.cos(b) * 280)} ${f(500 + Math.sin(b) * 280)}"/>`;
    }
    s += `<g stroke="#fff" stroke-opacity=".45" stroke-width="2.5" fill="none">${g}<circle cx="500" cy="500" r="150"/></g>`;
    const fire = ["#ff6b6b", "#ffd93d", "#6bcBff", "#b66bff", "#6bffb8"];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      s += `<path d="M${f(500 + Math.cos(a) * 160)} ${f(500 + Math.sin(a) * 160)} L ${f(500 + Math.cos(a + 0.12) * 250)} ${f(500 + Math.sin(a + 0.12) * 250)} L ${f(500 + Math.cos(a - 0.08) * 230)} ${f(500 + Math.sin(a - 0.08) * 230)} Z" fill="${fire[i % 5]}" opacity=".22"/>`;
    }
    s += `<ellipse cx="410" cy="390" rx="90" ry="45" fill="#fff" opacity=".55" transform="rotate(-30 410 390)"/>`;
    return s + sparkle(380, 360, 70) + sparkle(660, 620, 34) + sparkle(640, 330, 22);
  }
  // coloured stone held in tweezers
  s += gem(500, 520, 210, st, st === "emerald" ? "emerald" : "oval");
  s += `<path d="M40 120 L 400 360 M 60 90 L 420 330" stroke="url(#m-silver)" stroke-width="18" stroke-linecap="round"/>`;
  return s + sparkle(430, 400, 50);
}

function gems(motif, rnd) {
  let s = `<ellipse cx="500" cy="540" rx="420" ry="300" fill="#000" opacity=".55"/><ellipse cx="500" cy="540" rx="420" ry="300" fill="none" stroke="#b88a44" stroke-opacity=".5" stroke-width="3"/>`;
  const kinds = motif.stone === "diamond" ? ["diamond"] : ["diamond", "ruby", "emerald", "diamond"];
  const shapes = ["round", "oval", "pear", "emerald"];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd());
    const st = kinds[Math.floor(rnd() * kinds.length)];
    s += gem(500 + Math.cos(a) * 360 * d, 540 + Math.sin(a) * 240 * d, 14 + rnd() * 26, st, shapes[Math.floor(rnd() * 4)], rnd() * 360);
  }
  s += `<path d="M880 120 L 600 420 M 905 140 L 620 440" stroke="url(#m-silver)" stroke-width="14" stroke-linecap="round"/>`;
  return s + sparkle(420, 470, 36) + sparkle(640, 600, 22);
}

function box(motif, rnd) {
  const lining = motif.bg === "emerald" ? "#1d5a46" : motif.bg === "black" ? "#1a1410" : "#6e2131";
  let s = shadow(500, 860, 380, 50);
  s += `<path d="M180 380 L 820 380 L 780 120 L 220 120 Z" fill="${lining}"/><path d="M180 380 L 820 380 L 780 120 L 220 120 Z" fill="none" stroke="url(#m-gold)" stroke-width="6"/>`;
  s += `<path d="M200 360 L 800 360 L 765 140 L 235 140 Z" fill="#000" opacity=".25"/>`;
  s += `<rect x="150" y="400" width="700" height="420" rx="18" fill="${lining}"/><rect x="150" y="400" width="700" height="420" rx="18" fill="none" stroke="url(#m-gold)" stroke-width="6"/>`;
  s += `<rect x="190" y="440" width="620" height="340" rx="10" fill="#000" opacity=".3"/>`;
  const st = motif.stone === "none" ? "diamond" : motif.stone === "mixed" ? "emerald" : motif.stone;
  if (motif.metal === "platinum" || st === "diamond") s += `<g transform="translate(500 600) scale(.55) translate(-500 -560)">${ring({ style: "solitaire", metal: motif.metal, stone: st }, rnd)}</g>`;
  else s += `<g transform="translate(500 600) scale(.6) translate(-500 -520)">${necklace({ style: "collar", metal: motif.metal, stone: st }, rnd, { noShadow: true })}</g>`;
  return s;
}

function render(entry) {
  const { width: W, height: H, motif = {}, path } = entry;
  const rnd = seeded(path);
  const pos = motif.pos ?? (W / H > 1.6 ? "right" : "center");
  const focusX = pos === "right" ? 0.68 : pos === "left" ? 0.32 : 0.5;
  const kind = motif.kind;

  let subject = "";
  switch (kind) {
    case "ring": subject = ring(motif, rnd); break;
    case "earring": subject = earrings(motif); break;
    case "necklace": subject = necklace(motif, rnd); break;
    case "pendant": subject = pendant(motif); break;
    case "bracelet": subject = bracelet(motif); break;
    case "bangle": subject = bangle(motif); break;
    case "bust": subject = bust(motif, rnd); break;
    case "flatlay": subject = flatlay(motif, rnd); break;
    case "artisan": subject = artisan(motif, rnd); break;
    case "tools": subject = tools(motif); break;
    case "sketch": subject = sketch(); break;
    case "gem": subject = gemCloseUp(motif); break;
    case "gems": subject = gems(motif, rnd); break;
    case "box": subject = box(motif, rnd); break;
    default: subject = ""; // texture / showroom: background only
  }

  // placement: subject drawn in a 1000×1000 box
  const portraitish = kind === "bust";
  let fill = portraitish ? 1.0 : 1.04;
  if (W / H > 2.2) fill = portraitish ? 1.05 : 0.95; // banners
  let S = (Math.min(W, H) * fill) / 1000;
  let cx = W * focusX, cy = H * (portraitish ? 0.52 : 0.5);
  if (portraitish) cy = H - (1000 * S) / 2; // anchor bust to bottom edge
  let rot = 0;
  if (motif.view === "angle") rot = -14;
  if (motif.view === "macro") S *= 1.75;
  if (motif.view === "styled") S *= 0.88;
  if (portraitish && W / H < 1.2) {
    S = (W * 1.05) / 1000;
    cy = H - (1000 * S) / 2;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>${DEFS}</defs>
  ${background(W, H, motif.bg ?? "black", rnd, focusX)}
  ${subject ? `<g transform="translate(${f(cx - 500 * S)} ${f(cy - 500 * S)}) scale(${f(S * 1000) / 1000}) rotate(${rot} 500 500)" filter="url(#soft)">${subject}</g>` : ""}
  </svg>`;
  return svg;
}

/* ───────────── run ───────────── */
const imageFile = (entry) => join(ROOT, entry.storage === "source" ? "source" : "public", entry.path);
const queue = manifest.images.filter((e) => (!ONLY || e.path.includes(ONLY)) && (FORCE || !existsSync(imageFile(e))));
console.log(`Rendering ${queue.length} of ${manifest.images.length} images…`);
let done = 0;
const CONCURRENCY = 4;
async function worker() {
  while (queue.length) {
    const entry = queue.shift();
    const out = imageFile(entry);
    mkdirSync(dirname(out), { recursive: true });
    try {
      await sharp(Buffer.from(render(entry)), { density: 72 })
        .resize(entry.width, entry.height, { fit: "cover" })
        .webp({ quality: 84, effort: 5, smartSubsample: true })
        .toFile(out);
    } catch (err) {
      console.error(`✗ ${entry.path}: ${err.message}`);
      process.exitCode = 1;
    }
    done++;
    if (done % 25 === 0) console.log(`  ${done} done`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));
console.log(`Finished: ${done} images.`);
