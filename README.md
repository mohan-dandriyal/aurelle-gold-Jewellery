# Aurélle Jewels — Jewellery That Tells Your Story

A premium, fully static, multi-page fine-jewellery showcase built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion** (Framer Motion), **Swiper**, **Lucide React** and **React Icons**.

It is an enquiry-based showcase, not a shop: there is no cart, checkout, login or database. Every enquiry goes to WhatsApp or email.

> **Images:** the WebP files in `public/images` are **interim art plates** (stylised vector renders), not photographs. Each one has a photo prompt in [`IMAGE_MANIFEST.md`](IMAGE_MANIFEST.md). Replace the files in place (same path and size) when real photography is ready.
>
> **Contact details are demo values.** Edit `common.contact` in `src/data/template.json` before launch.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export → ./out
npm run start        # serve ./out locally (uses `npx serve`)
```

Other scripts:

| Script | Purpose |
|---|---|
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run images:generate` | Render missing interim art plates from the manifest (`-- --force` re-renders all) |
| `npm run images:verify` | Check every image referenced in the JSON exists at the right size |

Requires Node.js 20.19+ or 22.13+.

## Deployment (static hosting)

`next.config.ts` uses `output: "export"`, `trailingSlash: true` and `images.unoptimized: true`. After `npm run build`, upload the **`out/`** folder to any static host: Netlify, Vercel (static), Cloudflare Pages, GitHub Pages, S3 + CloudFront, Nginx or Apache.

`npm run build` also runs `scripts/fix-export-segments.mjs` (postbuild). On Windows, Next writes its per-route prefetch files into nested `__next.*` folders instead of the flat `__next.<route>.__PAGE__.txt` names the client requests, which causes 404s during link prefetching. The script flattens them; on macOS/Linux it does nothing. If you run `npx next build` directly, run `node scripts/fix-export-segments.mjs` afterwards.

- Set your real domain in `common.site.url`. Canonical URLs, Open Graph, `sitemap.xml` and `robots.txt` use it.
- On Nginx, use `try_files $uri $uri/ $uri.html =404;` and `error_page 404 /404.html;`.

## Pages (25)

| # | Page | Route | # | Page | Route |
|---|---|---|---|---|---|
| 01 | Home | `/` | 14 | Bangles | `/bangles` |
| 02 | About Us | `/about` | 15 | Bridal Jewellery | `/bridal` |
| 03 | Our Story | `/our-story` | 16 | Engagement | `/engagement` |
| 04 | All Collections | `/collections` | 17 | Traditional | `/traditional` |
| 05 | Gold Jewellery | `/gold-jewellery` | 18 | Contemporary | `/contemporary` |
| 06 | Diamond Jewellery | `/diamond-jewellery` | 19 | Signature | `/signature` |
| 07 | Silver Jewellery | `/silver-jewellery` | 20 | Jewellery Details | `/jewellery/[slug]` (37 pages) |
| 08 | Platinum Jewellery | `/platinum-jewellery` | 21 | Craftsmanship | `/craftsmanship` |
| 09 | Rings | `/rings` | 22 | Gallery | `/gallery` |
| 10 | Earrings | `/earrings` | 23 | Jewellery Care | `/jewellery-care` |
| 11 | Necklaces | `/necklaces` | 24 | FAQ | `/faq` |
| 12 | Pendants | `/pendants` | 25 | Contact Us | `/contact` |
| 13 | Bracelets | `/bracelets` | – | 404 | `not-found` |

## Project structure

```text
├── public/
│   ├── images/              # WebP assets, grouped by page/collection + image-manifest.json
│   │   ├── hero/ about/ banners/ collections/ gold/ diamond/ silver/ platinum/
│   │   ├── rings/ earrings/ necklaces/ pendants/ bracelets/ bangles/
│   │   └── bridal/ engagement/ traditional/ contemporary/ signature/
│   │       craftsmanship/ gallery/ contact/ care/
│   ├── logos/               # aurelle-logo.webp / .png (transparent, cleaned)
│   ├── fonts/               # (fonts are self-hosted by next/font)
│   └── main logo/logo.png   # original logo source
├── scripts/
│   ├── generate-images.mjs  # interim art-plate renderer (reads the manifest)
│   ├── verify-images.mjs    # checks JSON ↔ files ↔ dimensions
│   └── clean-logo.mjs       # removes the logo's red fringe, exports logo + favicons
├── src/
│   ├── app/                 # App Router routes, layout, sitemap.ts, robots.ts, icons
│   ├── components/
│   │   ├── animations/      # Motion-only: AnimatedSection, RevealHeading, ImageReveal, Parallax, Stagger, MotionProvider
│   │   ├── common/          # Container, SectionHeader, Breadcrumb, FAQAccordion, InquiryButton, WhatsAppButton, ScrollToTop…
│   │   ├── jewellery/       # JewelleryCard, JewelleryGrid, CollectionCard, CollectionFilter, ImageGallery, ImageLightbox, ProductImageGallery, ProductSlider
│   │   ├── layout/          # Header, MegaMenu, MobileMenu, SearchOverlay, Footer, Logo
│   │   └── sections/        # HeroSlider, InnerPageHero, CategoryGrid, … PageRenderer
│   ├── data/template.json   # ALL site content
│   ├── hooks/               # useLockBodyScroll, useEscapeKey, useScrolled
│   ├── lib/                 # data accessors, SEO helpers, utils
│   ├── styles/globals.css   # Tailwind v4 theme tokens + component classes
│   └── types/template.type.ts
├── IMAGE_MANIFEST.md        # every image with its size and generation prompt
└── next.config.ts
```

## Content model (`src/data/template.json`)

All content lives in one JSON file:

```jsonc
{
  "common": {
    "globalUI": { … },
    "site":     { "name", "tagline", "url", "logo", … },     // SEO + branding
    "contact":  { "phone", "whatsappNumber", "email", "address", "hours", "map", "form" },
    "breadcrumbs": { "AboutBreadcrumb": { "title", "paths", "bgImage", "layout" }, … },
    "Footer":   { … }
  },
  "categories": {
    "Aurelle": {
      "templateComponents": {
        "Aurelle": {
          "shared": { "Header": "AurelleHeader1", "Footer": "Footer" },
          "pages": {
            "about": {
              "route": "/about",
              "meta": { "title", "description", "image" },
              "components": [
                { "key": "Breadcrumb",  "component": "AboutBreadcrumb" },
                { "key": "AboutIntro",  "component": "AurelleAboutIntro" },
                …
              ]
            }
          }
        }
      },
      "sections": {
        "AboutIntro": { "variants": { "AurelleAboutIntro": { … } } },
        "JewelleryDetails": { "variants": { "AurelleJewelleryCatalog": { "labels", "items": [ /* 37 pieces */ ] } } },
        …
      }
    }
  }
}
```

- **Reorder, add or remove sections** on any page by editing its `components` array. `PageRenderer` maps each `key` to a component and loads `sections[key].variants[component]`.
- **Layouts are data-driven.** Most sections have a `layout` field, for example `InnerPageHero`: `split | cinematic | framed | minimal | centered`; `TypeShowcase`: `tabs | alternating | cards | stacked`; `InfoGuide`: `cards | table | split | steps | media`. That is how each page gets its own composition from shared components.
- **Jewellery** is listed once in the catalogue (`JewelleryDetails`). Sections refer to pieces by `slug`, and `generateStaticParams()` builds every `/jewellery/[slug]` page at build time.
- All JSON is typed in `src/types/template.type.ts`. The JSON is only read in Server Components (`src/lib/data.ts`), so it never ships to the browser in full.

### Contact form behaviour

The form validates name, email, phone (10–15 digits), interest, message and consent. It then **hands the enquiry to WhatsApp or the visitor's email app** (`common.contact.form.submitMethod`), and the visitor can choose the other channel too. It never shows a "sent successfully" message, because a static site cannot confirm delivery. To use a form service instead (Formspree, Getform, etc.), replace `send()` in `src/components/sections/ContactForm.tsx`.

"Enquire Now" on a jewellery page links to `/contact/?item=<name>#enquiry`, which pre-fills the piece in the enquiry.

## Design system

| Token | Value | Tailwind |
|---|---|---|
| Primary Gold | `#D4AF37` | `gold` |
| Light Gold | `#F3D58A` | `gold-light` |
| Antique Gold | `#B88A44` | `gold-antique` |
| Main Background | `#0C0906` | `ink` |
| Secondary Background | `#15100C` | `ink-2` |
| Card Background | `#1C1510` | `card` |
| Primary Text | `#F8F3E9` | `ivory` |
| Secondary Text | `#BDB2A3` | `muted` |
| Border | `#574326` | `line` |
| Burgundy | `#521B25` | `burgundy` |
| Emerald | `#102D25` | `emerald` |

Fonts: **Cormorant Garamond** (display), **Playfair Display** (editorial italics) and **Jost** (body/navigation), self-hosted via `next/font`.

## Animations

All animation uses **Motion** (`motion/react`). GSAP is not used. It includes hero text reveals and Ken Burns image drift, masked heading reveals, clip-path image reveals, subtle scroll parallax, staggered cards, layout-animated filters, mega-menu, accordion and mobile-menu transitions, and lightbox transitions. `MotionConfig reducedMotion="user"` honours `prefers-reduced-motion`, and parallax and hero autoplay turn off for those visitors.

## Accessibility and SEO

- Semantic landmarks, skip link, one `h1` per page and an accessible breadcrumb.
- Keyboard-operable dropdowns and mega menus (Enter/Space/↓, Esc returns focus), tabs (arrow keys), accordion (`aria-expanded`/`aria-controls`) and lightbox (←/→/Esc).
- 44px+ touch targets, visible focus rings and a body scroll lock for overlays.
- Unique title, description, canonical and Open Graph data per page, generated from JSON.
- `sitemap.xml` (all pages and jewellery), `robots.txt`, and JSON-LD for `JewelryStore`, `BreadcrumbList` and `Product`.

## Replacing images with photography

1. Open `IMAGE_MANIFEST.md` (or `public/images/image-manifest.json`).
2. Generate or license a photo per entry using its prompt, at the listed size.
3. Export as WebP (quality 80–85) and overwrite the file at the same path.
4. Run `npm run images:verify`, then `npm run build`.
# aurelle-gold-Jewellery
