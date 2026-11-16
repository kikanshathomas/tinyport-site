# CLAUDE.md

## What this repo is
Static marketing site for Tiny Port at tinyport.app, served by GitHub Pages. Plain static HTML and CSS, built from the tinyterminal-site template. GitHub Pages builds it with Jekyll; `_config.yml` (copied from tinyterminal-site) keeps CLAUDE.md and .claude off the live site, and no file has front matter, so every page is copied as-is.
Brand: navy `--navy` (#2d4a6d) is the Tiny Port accent (eyebrows, the "Tiny" wordmark, stats, footer headings); teal stays the action colour (buttons, pills, links, focus), per games/idle-airport/brand/BRAND.md.

## Placeholders still open (v1 build, 2026-11-16)
Marketing could not read kikanshathomas/ubersoft-company when v1 was built, so these are placeholders, marked `class="ph-tag"` or `PLACEHOLDER` in the source (`grep -rn PLACEHOLDER .` lists them):
- index.html copy (lede, stats, features, three benefits, two FAQ answers, footer save line): from games/tiny-port/store/play-listing.md, v1 facts only.
- privacy.html body: games/tiny-port/store/privacy-policy.md, word for word.
- app-ads.txt: games/tiny-port/store/app-ads.txt, exactly (the current line is copied from tinyterminal-site).
- Icons, favicons, og.png and shot-1..4: generated placeholder art in the brand colours; rebuild from games/tiny-port/brand/icon-512.png and feature.png at the same sizes (shot-* stay 540x960).

## Ubersoft working rules (Thomas, CEO, 2026-10-29)
- Every task is its own small branch and its own PR. No umbrella PRs; smaller tasks over large ones.
- Every task belongs to a department: Engineering (code), DevOps (security review, deploys, servers), QA & Security (review, clearance, verification), Design (visual/UX), Product (specs), Marketing, Sales, Support, HR & Finance. The CEO assigns, reviews and reports; the CEO does not do the hands-on work.
- Flow: department builds -> DevOps security review -> QA review -> CEO merges. Nothing merges without QA.
- Never push directly to the default branch, even though GitHub does not block it. Open a PR.
- Nothing reaches production/live (punchi.tv, app store releases, live sites) without QA clearance in the ledger (kikanshathomas/ubersoft-company, company/audit/cleared.md) and Thomas's go.
- Never commit secrets, keys or env files.
- QA & Security owns every product's changelog (changelog.md / changelog.txt, including store release notes) and punchi.tv's What's New (punchi-site src/lib/whats-new.ts). Other departments do not edit them; QA updates them as its own PR when work ships.
