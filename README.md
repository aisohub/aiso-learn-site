# AISO Learn — Phase 2a Marketing Site

Next.js 15 (App Router) + next-intl. EN / PT / FR at launch. Staging-only on Cloudflare Pages until GO-LIVE replaces the coming-soon page.

## Quick start

```bash
npm install
npm run dev    # http://localhost:3030
```

## Architecture

- **Framework:** Next.js 15 (App Router, React 19 RC)
- **i18n:** `next-intl` with locale segment routing: `/en/...`, `/pt/...`, `/fr/...`
- **Styling:** Tailwind CSS with Brand Bible tokens (violet `#8B5CF6` accent on navy `#0A1628`)
- **CMS (blog + legal):** **MDX + file-based** (`src/content/blog/<locale>/<slug>.mdx`). See [decision record](../../Documents/Obsidian%20Vault/Projects/aiso-learn-site/decisions/2026-04-22-cms-and-i18n-choice.md).
- **Deployment target:** Cloudflare Pages preview (staging). Production swap happens at GO-LIVE.

## 25-route page inventory

All routes live under `src/app/[locale]/` and get a locale prefix. Full inventory maps to `Brands/AISO Learn/Website/2026-04-20-phase2-site-plan.md` §1.

| # | Route |
|---|-------|
| 1 | `/` |
| 2 | `/services` |
| 3 | `/services/team-engagement` |
| 4 | `/services/public-cohorts` |
| 5 | `/services/enterprise` |
| 6 | `/services/compare` |
| 7 | `/scorecard` |
| 8 | `/scorecard/result` |
| 9 | `/about` |
| 10 | `/resources` |
| 11 | `/resources/ai-act` |
| 12 | `/resources/ai-act/article-4-ai-literacy` |
| 13 | `/resources/ai-act/plain-english` |
| 14 | `/resources/checklist` |
| 15 | `/resources/curriculum-templates` |
| 16 | `/resources/blog` |
| 17 | `/resources/blog/[slug]` |
| 18 | `/case-studies` |
| 19 | `/case-studies/[slug]` |
| 20 | `/pricing` |
| 21 | `/contact` |
| 22 | `/legal/privacy` |
| 23 | `/legal/terms` |
| 24 | `/legal/imprint` |
| 25 | `/legal/cookies` |

Plus root-served technical files: `/robots.txt`, `/sitemap.xml` (locale-aware), `/llms.txt`.

## Commands

- `npm run dev` — local dev on :3030
- `npm run build` — production build
- `npm run typecheck` — TS without emit
- `npm run lint` — Next/ESLint

## Status

**Phase 2a scaffold — 2026-04-22.** Skeleton shells only. Copy flows in from `marketing-team-lead` + translation workstream. Tokens firm up from `brand-ambassador` handoff.
