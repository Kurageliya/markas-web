# Product

<!-- impeccable:product-schema 1 -->

<!-- Written by a dispatched agent from the owner's brief (no interview was possible in that run). Facts below come from the brief and from the owner's GitHub account; items marked (inferred) were not confirmed by the owner. -->

## Platform

web

## Stack

Brief: plain HTML + CSS + JS, no build step, no framework (same as Kurageliya/mugiwara). Served by GitHub Pages from the root of `main`. The list of sites lives in one data file (`data.js`) so adding a site is one entry. Fonts self-hosted.

## Users

The owner (GitHub: Kurageliya, Muhtarur Rijal, back end developer) first: opens the page often to jump to one of their small websites, see whether it is up, and reach its repo. Second: people the owner shows it to, since it doubles as a small portfolio. Opened on phones (360px) and desktop.

## Product Purpose

One page that lists all of the owner's small websites in one place: a link to each, whether it is online right now, when it was last updated, and a button to its GitHub repo. Success: from opening the page to landing on the right site or repo in one tap, and a visitor gets a sense of who makes these sites.

## Positioning

Not a generic link list or dashboard: it is the owner's own "markas" (headquarters), with live status checked from the browser and dates read from the owner's public GitHub repos.

## Operating Context

- Live data in the browser: "Terakhir diperbarui" from one unauthenticated request to `https://api.github.com/users/Kurageliya/repos`; must fail gracefully when rate-limited (60 requests/hour per IP) or offline.
- Status online: checked per site from the browser by loading a small image that exists on that site (`cek` in `data.js`), or a CORS request that must return 2xx, with an 8 s timeout. A 404/500 counts as offline.
- Private repos are not listed on the public page (owner decision, 2026-12-08). `data.js` still supports `privat: true` (no repo button, stored date) if that changes.

## Capabilities and Constraints

- UI language: casual Indonesian.
- Sites (verified with curl on 2026-12-08): akai-ito, Kurageliya.github.io (profil), satu-film-lagi, rijal-silva (shows a lock page), mugiwara, aura-decoder.
- Not hosted / not websites: tour-de-lombok (Spring Boot), go-sinau (Go API).

## Brand Commitments

- The owner does not want work that looks AI-generated: no purple/blue gradients, glassmorphism, plain grids of identical rounded cards with emoji icons, Inter everywhere, generic "Welcome to my projects" heros, stock dashboard look (from this brief and the akai-ito PRODUCT.md).
- Each of the owner's sites has its own clear theme, Indonesian copy, personal tone; Indonesian names in code (class names, CSS variables) as in their other repos.

## Evidence on Hand

- Real sites and repos listed above; screenshots of the live sites can be captured.
- No visitor counts, testimonials or usage numbers exist. Do not invent any.

## Product Principles

1. One tap to anywhere: every site and repo is a direct link, visible without digging.
2. Honest live state: show checking, online and offline as they are; never fake a status or a date.
3. Works when things fail: offline or rate-limited, the list and links still work.
4. Personal, not a template (inferred from the owner's other sites).

## Accessibility & Inclusion

Good contrast, respects prefers-reduced-motion, works at 360px wide, status never carried by colour alone.
