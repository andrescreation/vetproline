# VetProLine — Master Project Blueprint (`agent.md`)

> **Status:** Approved & Locked (Initialization Phase)
> **Owner:** `andrescreation1@gmail.com` (`@andrescreation1`)
> **Project:** VetProLine — Veterinary Practice Management Software (Product of WebService Africa)

---

## 1. Core Architectural Decisions

- **Project Type:** Company / Product Marketing & Multi-Page Frontend Prototype (Client Pitch Demo)
- **Tier:** Free-Tier Architecture (Vercel)
- **Repository Structure:** `repo_structure: monorepo`
  - `/frontend` — Isolated Next.js UI Layer (Vercel Root Directory: `frontend`)
  - `/backend` — Reserved for future backend/API implementation (not built in this frontend-only phase)
- **Source Pack:** `VetProLine-Concept-01-Agent-Pack/` (reference design `VetProLine-Concept-01-Straight-Marquee-Bell.webp` and local assets `01b` through `08`).

---

## 2. Locked Tech Stack (`/frontend`)

- **Framework:** Next.js (Latest Stable, App Router, SSG/Static Export-compatible)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS + CSS Custom Properties (`globals.css`)
- **Animation:** Framer Motion + CSS Keyframes + Lenis (disabled for `prefers-reduced-motion`)
- **Icons:** Lucide React + custom inline SVGs (**Zero emojis permitted anywhere**)
- **Fonts:** `Manrope` (700, 800) & `Inter` (400, 500, 600, 700) via `next/font/google`
- **Images:** `next/image` with local assets in `frontend/public/assets/vetproline/`
- **Forms & Validation:** React Hook Form + Zod + `xss` sanitization
- **Utilities:** `clsx`, `tailwind-merge`

---

## 3. Animation Strategy (Locked)

- **Hero Bell Announcement (`BellAnnouncement`):**
  - Small amber bell icon (22–26px), NO pill badge, NO curved outline, NO yellow dot.
  - On load: jingle rotation (`0, -18, 14, -10, 6, 0` deg over ~0.7s, `transform-origin: top center`) with small curved motion arcs on both sides that fade out.
  - Text `"Free Early Access, Ends Dec 31"` emerges from the right of the bell and settles beside it.
  - Subtle repeat jingle every 8–10s. Screen readers receive full text immediately.
- **Hero Media (`HeroMedia`):**
  - Swappable component supporting `mode="image"` (default, `02-hero-vet-dog-laptop.webp`) and `mode="video"` (MP4/WebM + poster fallback, muted, loop, playsInline, no controls).
- **Testimonials Marquee (`TestimonialsMarquee`):**
  - Two straight, level horizontal rows (NO slant, NO diagonal tilt).
  - Opposite scroll directions, seamless endless loop (`translateX` by 1 list width, 40–55s linear), edge fade masks, pause on hover and `focus-within`.
  - Realistic generated names + clinic roles (no `"Sample Name"` labels) in `data/content.ts` with `TODO` comment for client sign-off; includes verified testimonial (`Dr Alli Oluwaseun, ALLISMIC VET WORLD`).
- **Scroll Reveals & Micro-Interactions:**
  - Fade up 16–24px, once only, staggered (~80ms).
  - Stats bar count-up (`1`, `100%`) on viewport entry.
  - Card hover lifts (`-4px`), icon fills, arrow nudges, FAQ & Get-Started-FAQ `+`/`-` accordion rotation.
- **Accessibility:** Full `prefers-reduced-motion` fallback across bell, marquee, Lenis, counters, and hero video.

---

## 4. Pages & UI Overrides

- **Homepage (`/`):** All 12 sections from PRD in exact order.
- **Dedicated Navigation Pages:** `/features`, `/who-its-for`, `/testimonials`, `/faq`, `/login`, `/join` (or `/get-started`).
- **Legal & Company Pages:** `/terms`, `/privacy`, `/contact` — tailored to VetProLine (WebService Africa) and compliant with **Nigeria (NDPA 2023 / NDPR)**, **EU (GDPR)**, and **US (CCPA/CPRA)** data protection standards.
- **Get Started Right Panel:** Heading MUST be **FAQ** (not "Contact Information"), with interactive `+` expand/collapse buttons on all 4 items.
- **Footer Social Icons:** Editable config in `data/content.ts` with clean SVG/Lucide icons.

---

## 5. Git Branching, CI/CD Security & Deployment Strategy

- **Staging Branch (`andre`):** All local commits push to `andre` via `/home/andre/.local/bin/git-push-guard`.
- **Production Branch (`main`):** Triggers Vercel production deployment. Updated only via PR from `andre` -> `main`.
- **CI/CD Security Gate (`.github/workflows/security-gate.yml`):** Scans PRs and pushes for obfuscated code, trojans/malware patterns, malicious `postinstall` scripts, `.vscode` task injections, and leaked secrets.
