# 南海数港 · 词元交易所 — 官网（aaronalphax.com）

Nanhai Data Port · Token Exchange — official site. One brand, two lines:

- **AI lead-gen systems** （获客系统）: TideSignal （通用版） / TentReach （帐篷版） — `/systems`
- **Token Exchange** （词元交易所）: multi-model API channel — `/token`

The main domain is the brand front door only. Products live on their own
deployments (linked from the site); the token platform lives on
`api.aaronalphax.com` and is linked explicitly — this repo no longer rewrites
traffic to it.

## Stack

Astro 7 + Tailwind CSS v4, based on AstroWind (MIT). Bilingual: English at
root, Chinese under `/zh/`. Deployed on Vercel from this repo.

## Develop

```bash
npm install
npm run dev     # local dev
npm run build   # production build to dist/
```

Key files: `src/config.yaml` (site identity/SEO), `src/site-nav.ts`
(locale-aware header/footer + the single contact source), `src/pages/`
(EN pages) and `src/pages/zh/` (ZH pages), `src/components/CustomStyles.astro`
(zinc palette + harbor-blue accent).
