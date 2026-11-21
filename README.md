# aaronalphax.com — AaronAlphaX Corporate Site

Static corporate site for AaronAlphaX. Two lines of business only:

1. **Nanhai Data Port** — neutral token exchange (live at <https://nanhai.aaronalphax.com/>)
2. **AI Delivery** — complete AI systems delivered whole to owners with their own technical teams (Platform Shell / Manufacturing AI Employee System / AI Workflow Services)

Pure static files. No build step, no framework, no tracking, no paid assets or font services (system font stack, same as the Nanhai site).

## Structure

```
index.html            — the whole site (markup + CSS + a small mobile-menu script)
assets/
  logo-icon.svg       — red-bow ship mark (header / footer)
  logo-full.svg       — full logo lockup
  logo-full-1520.png  — Open Graph image
  logo-icon-192.png   — apple touch icon
  favicon-16.png / favicon-32.png
```

## Design system

Inherited 1:1 from the Nanhai Data Port site so both properties read as one brand:

- Palette: `--bg #070604`, `--panel #12100b`, `--line #2a2317`, `--gold #c9a227`, `--gold2 #e8cf7a`, `--text #f2ead8`, `--muted #a89c7d`
- Signature element: the 3px gold streak with a slow 7s sweep under the header rule
- Section pattern: letterspaced gold tag + H2 + muted sub-copy, panel cards with 14–18px radius
- Hero: radial gold glows, gradient-gold headline span, 4-up stat cards

## Template research & licence note

Per brief, top-tier landing-page references (Linear / Vercel / Stripe class) and open-source GitHub templates were evaluated as the base ("抄作业"):

| Candidate | Repo | Licence | Stars (checked 2026-11-21) | Verdict |
|---|---|---|---|---|
| AstroWind | `onwidget/astrowind` | MIT | ~6,100 | Selected reference — section architecture (hero / features / stats / CTA) |
| Landing-Page | `tailwindtoolbox/Landing-Page` | MIT | ~1,450 | Alternate, single-file Tailwind |
| Astroship | `surjithctly/astroship` | GPL-3.0 | ~2,000 | Rejected — copyleft |
| Open React Template | `cruip/open-react-template` | none detected | ~4,700 | Rejected — no licence |

**Restriction encountered:** the AstroWind clone downloaded for this build failed an execution-risk check in the build environment, so its code was **not** installed, built, copied or vendored into this site (running its install/build scripts would execute third-party code). The shipped markup is original code written to the Nanhai design system above, following the reference template's section architecture. If literal reuse of the MIT template code is wanted later, processing the clone needs an explicit go-ahead first. AstroWind is MIT-licensed (© OnWidget) — had its code been vendored, this note plus its `LICENSE.md` would be the attribution.

Logo assets are AaronAlphaX's own brand files, reused from the Nanhai Data Port logo kit.

## Content rules (do not break on edits)

- English only, site-wide.
- **No prices anywhere.** The Proof section uses headcount / person-day / elapsed-time figures only.
- Nothing about key sourcing; models are referred to by model name only.
- No invented customers, revenue figures or testimonials. Proof numbers trace to `AI工作量成本对比表.md` (34 deliverables, 5 days, 200–280 person-days, 10-person / 8-function conventional team).
- Contact is `sales@aaronalphax.com` only.

## Deploy

Copy this directory to any static host and point `aaronalphax.com` / `www` at it. Examples:

```bash
# plain static server check
python3 -m http.server 8000 --directory .

# Netlify (current DNS target for root/www)
# publish directory = this folder; no build command
```

Deployment and DNS changes are handled separately by the main agent — this folder is the complete, deployable artifact.
