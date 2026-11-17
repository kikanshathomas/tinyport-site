# CLAUDE.md

## What this repo is
Static marketing site for Tiny Port at tinyport.app, served by GitHub Pages. Plain static HTML and CSS, built from the tinyterminal-site template. GitHub Pages builds it with Jekyll; `_config.yml` (copied from tinyterminal-site) keeps CLAUDE.md and .claude off the live site, and no file has front matter, so every page is copied as-is.
Brand: navy `--navy` (#2d4a6d) is the Tiny Port accent (eyebrows, the "Tiny" wordmark, stats, footer headings); teal stays the action colour (buttons, pills, links, focus), per games/idle-airport/brand/BRAND.md.

## Where the content comes from (v1, 2026-11-17)
Copied into the site's own files from ubersoft-company commit 28c08c8c (games/tiny-port/store and games/tiny-port/brand), as synced to this repo's content/ folder (branch content/company-sync, PR #2). The site never links to or serves content/: `_config.yml` excludes `content`, so even if content/ is merged it is not published. Whether content/ stays in this repo is Thomas's or the CEO's call.
- index.html copy: store/play-listing.md, v1 facts only. No prices on the site.
- privacy.html article: store/privacy-policy.md, word for word. The effective date stays "[the date tinyport.app goes live]" until go-live (the CEO tracks it).
- app-ads.txt: store/app-ads.txt, byte for byte.
- Icons and favicons: resized from brand/icon-512.png.
- og.png (1200x630) and shot-docks/berths/ferry/wings (540x960): composed in the store screenshot style (play-listing.md section 4: Inter 800 caption, Inter 500 sub-line, cream ground) around whole-station and whole-berth crops of the game screen in brand/feature.png, at about 1.24x. Text is set live in US English ("harbor"), so feature.png's "harbour" does not appear. Replace the shots with real v1 screenshots later, same names and size.

## Ubersoft working rules (Thomas, CEO, 2026-10-29)
- Every task is its own small branch and its own PR. No umbrella PRs; smaller tasks over large ones.
- Every task belongs to a department: Engineering (code), DevOps (security review, deploys, servers), QA & Security (review, clearance, verification), Design (visual/UX), Product (specs), Marketing, Sales, Support, HR & Finance. The CEO assigns, reviews and reports; the CEO does not do the hands-on work.
- Flow: department builds -> DevOps security review -> QA review -> CEO merges. Nothing merges without QA.
- Never push directly to the default branch, even though GitHub does not block it. Open a PR.
- Nothing reaches production/live (punchi.tv, app store releases, live sites) without QA clearance in the ledger (kikanshathomas/ubersoft-company, company/audit/cleared.md) and Thomas's go.
- Never commit secrets, keys or env files.
- QA & Security owns every product's changelog (changelog.md / changelog.txt, including store release notes) and punchi.tv's What's New (punchi-site src/lib/whats-new.ts). Other departments do not edit them; QA updates them as its own PR when work ships.
