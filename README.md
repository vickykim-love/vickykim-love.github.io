# Vicky Kim — Portfolio

Personal portfolio for **Vicky Kim**, Growth Marketing Lead (Sydney · EN/KO).
Built with **Vite · TypeScript · React 19 · Tailwind CSS v4 · basecn (shadcn on Base UI)** and deployed to **GitHub Pages**.

> Design reference: sashahalabi.com — rebuilt in a white / charcoal / signal-red palette, with the
> _Current role_ highlights moved to the **left** column.

## Features

- 🇬🇧 / 🇰🇷 **English (default) ↔ Korean** toggle — persisted in `localStorage`, shareable via `?lang=ko`,
  updates `<html lang>`, title and meta description, animated with the View Transitions API.
- **⌘K / Ctrl+K quick menu** (cmdk, lazy-loaded) — jump to sections, copy email, switch language, download résumé.
- Sticky nav with **scroll-spy** and a mobile slide-out menu (basecn Sheet).
- Hero that enters once on load, with a revenue card (sparkline + channel mix). No scroll-triggered fades, counters or marquees.
- **Current role** section: highlights on the left, sticky role summary on the right.
- Filterable **case studies** with detailed dialogs (Problem → What I did → Result). Add a real screenshot per case with `cover: "work/<file>.jpg"` (file in `public/work/`).
- Email dialog: copy to clipboard / open in Gmail / open in mail app (+ toast).
- **Print stylesheet** that doubles as a résumé when no PDF is supplied.
- SEO: Open Graph image, JSON-LD `Person` schema, semantic landmarks, skip link, keyboard-friendly.

## Copy & taste check

The page was reviewed against [taste-skill](https://github.com/leonxlnx/taste-skill)'s copy-lint and checklist
(no scroll-reveal, no fake pulse dots, no invented quote, no footer sign-off, em dashes and eyebrow labels within budget).
To re-run the copy lint after editing content:

```bash
git clone --depth 1 https://github.com/leonxlnx/taste-skill /tmp/taste-skill
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --dump-dom http://localhost:5173/ > /tmp/page.html
node /tmp/taste-skill/skills/taste-skill/scripts/copy-lint.mjs /tmp/page.html --kind service
```

## Edit the content

All copy lives in typed files — TypeScript will tell you if the two languages drift apart.

| File                                         | What                                        |
| -------------------------------------------- | ------------------------------------------- |
| [`src/content/site.ts`](src/content/site.ts) | Email, LinkedIn, résumé PDF, portrait photo |
| [`src/content/en.ts`](src/content/en.ts)     | English copy (default)                      |
| [`src/content/ko.ts`](src/content/ko.ts)     | Korean copy (same shape as `en.ts`)         |

> [!IMPORTANT]
> The current copy is **realistic placeholder content** (company names, numbers, schools). Replace it with real details before publishing.

- **Portrait**: drop `vicky.jpg` into `public/` and set `photoFile: "vicky.jpg"` in `site.ts`.
- **Résumé**: drop `resume.pdf` into `public/` and set `resumeFile: "resume.pdf"`.
- `**bold**` in copy renders as emphasised ink text; `*italic*` as italics.
- **OG image**: edit `scripts/og.html`, then `bun run og` (uses local Google Chrome).

## Develop

```bash
bun install
bun run dev        # http://localhost:5173
bun run check      # Biome lint + format check (recommended)
bun run check:fix  # Biome auto-fix + format
bun run build      # type-check + production build to dist/
bun run preview
```

Add more basecn components with:

```bash
bunx shadcn@latest add @basecn/<component>
```

## Deploy to GitHub Pages

1. Create a **public** repository on GitHub (e.g. `portfolio` or `<username>.github.io`) and push:

   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and publishes `dist/`.

The Vite `base` is `./`, so the site works both at `https://<username>.github.io/` and `https://<username>.github.io/<repo>/` without changes.
