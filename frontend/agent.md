# VetProLine Frontend — Architecture & Standards (`frontend/agent.md`)

> **Layer:** Strictly Isolated UI Layer (`/frontend`)
> **Deployment:** Vercel (Free-Tier, Root Directory: `frontend`)

---

## 1. Design Tokens (Source of Truth)

All colors must be defined in `src/app/globals.css` / `tailwind.config.ts` — never scatter raw hex values in components.

- `--navy-950`: `#07263F`
- `--navy-900`: `#0B3556`
- `--navy-800`: `#10456E`
- `--teal-700`: `#0B7285`
- `--teal-600`: `#07889B`
- `--teal-500`: `#00A6B6`
- `--cyan-400`: `#22C3D6`
- `--amber-500`: `#F6A609`
- `--amber-400`: `#FFB81C`
- `--ink-900`: `#102A43`
- `--ink-600`: `#486581`
- `--ink-500`: `#5B7186`
- `--bg-soft`: `#F5F9FB`
- `--bg-mist`: `#EEF6F8`
- `--border-soft`: `#DCE8EE`
- `--white`: `#FFFFFF`

## 2. Hard Rules

- **Zero Emojis / Zero AI Slop:** Use Lucide React or custom SVGs only.
- **Zero Backend Leakage:** No database clients, secret keys, or server-side secrets in `/frontend`.
- **Package Installs:** Always use `zsh -ic "source ~/.safe-install.sh && safe-install"`. Never raw `npm install`.
- **Security Headers:** Configure `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, and `Referrer-Policy` in `next.config.*`.
- **Input Safety:** All form inputs validated with `zod` and sanitized with `xss`.
