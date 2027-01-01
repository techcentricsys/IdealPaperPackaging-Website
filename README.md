<p align="center"><img src="images/logo.svg" alt="Ideal Paper Packaging logo" width="320"></p>

# Ideal Paper Packaging (`ashab-website` branch)

Website for **Ideal Fluting & Craft Paper (Private) Limited** — Sheikhupura, Pakistan.  
Supplies kraft paper, test liner, paper reels / jumbo rolls, and printed corrugated packaging for businesses in Pakistan and export markets.

## Live Preview (`ashab-website`)

- **Vercel Preview URL:** [https://idealpaper-packaging-ashab-preview.vercel.app/](https://idealpaper-packaging-ashab-preview.vercel.app/)
- **Production Domain:** [https://idealpaperpackaging.com](https://idealpaperpackaging.com)
- **Branch:** [`ashab-website`](https://github.com/techcentricsys/IdealPaperPackaging-Website/tree/ashab-website)

## Key Features

- **Full-screen Hero & Running Marquee:** Fixed kraft-reel hero background (`images/optimized/hero-bg.webp`) with a smooth 3-slide text carousel (keyboard + swipe + autoplay, reduced-motion safe) and continuous marquee ticker.
- **Sticky Frosted Navigation:** Elevated amber box logo mark, balanced pill nav links, scroll progress bar, persisted dark/light mode toggle, and responsive mobile drawer (`≤1180px`).
- **Complete Multi-Page Static Architecture (HTML, CSS, JS):**
  - **Home** (`/`) — Hero slider, marquee, Key Strengths, About preview, Mission & Vision, Products, Industries, Capabilities/Services, How We Work, Gallery preview, Contact CTA.
  - **About Us** (`/about/`) — Who We Are, Core Values, animated operational timeline, Commitment card, Who We Serve, Factory Gallery.
  - **Products** (`products/`) — Overview + dedicated pages for [Kraft / Craft Paper](products/kraft-paper/index.html), [Test Liner](products/test-liner/index.html), [Paper Reels](products/paper-reels/index.html), [Corrugated Packaging](products/corrugated-packaging/index.html) (with FAQ accordion), and [Other Paper Products](products/other-paper-products/index.html) — each with features, applications, and specification tables.
  - **Capabilities & Services** (`/capabilities/`), **Why Us** (`/why-us/`), **Quality & Sustainability** (`/quality/`), **Industries** (`/industries/`).
  - **News & Guides** (`/news/`) — Filterable evergreen packaging guides (`All`, `Guides`, `Packaging`, `Exports`).
  - **Gallery** (`/gallery/`) — Factory line photos and refined studio produce carton shots (`carton-apple.jpg`, `carton-guava.jpg`, `carton-apple2.jpg`, `carton-apricot.jpg`, `carton-persimmon.jpg`).
  - **Careers** (`/careers/`) — Open Sheikhupura plant roles, hiring journey timeline, WhatsApp application link.
  - **Contact** (`/contact/`) — Address (Google Maps link), phone, email, WhatsApp enquiry card, and pre-filled WhatsApp enquiry form with placeholders.
  - **Privacy Policy** (`/privacy-policy/`) & custom **404** (`404.html`).
- **Motion & Accessibility:** Progressive-enhancement scroll reveals (`html.js-anim .rv` — content remains visible if JavaScript fails), staggered cards, scroll-linked timeline line, hover zoom, and full `prefers-reduced-motion` support.
- **Responsive Design:** Verified across `390px`, `768px`, `1280px`, and `1440px` viewports with zero horizontal overflow.

## Local Setup

No build step is required to preview the static site:

```bash
git clone -b ashab-website https://github.com/techcentricsys/IdealPaperPackaging-Website.git
cd IdealPaperPackaging-Website
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Contact

- **Address:** 31 KM Lahore Rd, Sheikhupura, Pakistan
- **Phone / WhatsApp:** [+92 329 4095098](tel:+923294095098)
- **Email:** [info@idealpaperpackaging.com](mailto:info@idealpaperpackaging.com)
