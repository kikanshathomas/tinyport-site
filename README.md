# tinyport-site

Marketing site for **Tiny Port** (Tiny series #4, Ubersoft), intended for [tinyport.app](https://tinyport.app/). The website pull request calls the product Tiny Port: Idle Docks.

## Current state

`main` holds this README and nothing else. The repository reports GitHub Pages as off. There is no `CNAME`, no Jekyll `_config.yml`, and no workflow under `.github/`. The site is unpublished.

Checked 2026-11-19.

## Open pull requests

Two pull requests are open. GitHub's draft flag is off on both.

| PR | Branch | What is on it |
|---|---|---|
| [#1 Marketing: Tiny Port website v1](https://github.com/kikanshathomas/tinyport-site/pull/1) | `marketing/tiny-port-website-v1` | Static pages (`index.html`, `download.html`, `privacy.html`, `404.html`), `app-ads.txt`, `robots.txt`, `sitemap.xml`, icons, `CNAME` (`tinyport.app`), and `_config.yml`. Same shape as [tinyterminal-site](https://github.com/kikanshathomas/tinyterminal-site). |
| [#2 Content: Tiny Port store package and brand art for the site](https://github.com/kikanshathomas/tinyport-site/pull/2) | `content/company-sync` | `content/store/` and `content/brand/`, copied from `ubersoft-company` `games/tiny-port/` at `28c08c8c3dc02425381cf7d56178a251ad7b1c9c`. |

#1 asks to merge #1 before #2. #1 also says merging it leaves the site offline until the go-live steps below.

## How it would be published

The live pattern is tinyterminal-site: GitHub Pages builds `main` at the repo root with Jekyll and the domain in `CNAME`. Tiny Terminal's Pages source is branch `main`, path `/`, domain `tinyterminal.app`.

PR #1 is that setup for Tiny Port. Its `_config.yml` exists to keep internal files off the site. The exclude list is `CLAUDE.md`, `.claude`, and `content`. `README.md` and `docs/` are still missing from that list.

On the live Tiny Terminal site, that same gap publishes the README: `https://tinyterminal.app/README.md` returns the repo README. Before Pages is turned on here, add `README.md` and `docs/` to the exclude list on the marketing branch. This README names internal repos and the release gate, so it belongs off tinyport.app.

Go-live order, as #1 states it:

1. QA clearance line in `ubersoft-company` `company/audit/cleared.md`.
2. Thomas's go.
3. GitHub Pages, plus DNS for `tinyport.app`.

## Relation to tinyport-dev

| Repo | Role |
|---|---|
| [tinyport-dev](https://github.com/kikanshathomas/tinyport-dev) | Game source. What runs there today is the harbour model and its tests. Docs live in `docs/`, and `docs/deploy.md` links the two pull requests above. |
| [tinyport](https://github.com/kikanshathomas/tinyport) | Android packaging for Google Play. On `main`, code arrives by pull request. |
| **tinyport-site** (this repo) | Marketing site for tinyport.app. |
| `ubersoft-company` `games/tiny-port/` | Design and store package. PR #2 copies from that tree. |

This README is the whole doc set on `main`. Overview, architecture, setup, and deploy pages wait until the site files themselves are on `main`.
