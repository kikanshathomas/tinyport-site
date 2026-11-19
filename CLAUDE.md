# CLAUDE.md

## What this repo is
Static marketing site for Tiny Port: Idle Docks at tinyport.app, served by GitHub Pages. Plain static HTML and CSS. GitHub Pages builds it with Jekyll; `_config.yml` (the same file as zbilltracker-site and tinyterminal-site) keeps CLAUDE.md and .claude off the live site, and no file has front matter, so every page is copied as-is.
Sibling repos: `tinyport-dev` (game source and the design copy the site's facts come from) and `tinyport` (Android packaging).

## Ubersoft working rules (as of 2026-11-19)
- GitHub is only for committing code. No pull requests, no issues as task tracking, no Actions.
- Marketing builds and QA checks locally. Marketing commits only after the CEO passes on QA's OK.
- Nothing goes live (GitHub Pages, the domain, the Play listing link) without QA's cleared line in the local ledger and Thomas's go.
- Facts about the game come only from `tinyport-dev`. Where a fact is missing, leave a marked `GAP-` comment; do not invent.
- Never commit secrets, keys or env files.
- QA & Security owns every product's changelog. Other departments do not edit it.
