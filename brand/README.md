# RipCurrent AI — Brand Asset Kit

Finalized identity mark (**Channel Break**): a 180°-symmetric three-path hydrodynamic mark depicting an offshore rip channel parting opposing wave fronts. Engineered with clean Bézier geometry (`viewBox="0 0 64 64"`), zero stroke-overlap artifacts, and full legibility down to `16px` favicons and 1-bit monochrome print.

## Color Palette

| Token | Dark Mode (Primary) | Light Mode | Monochrome |
| :--- | :--- | :--- | :--- |
| Background | `#070A0E` | `#F8F9FA` | Transparent |
| Primary Ink | `#EEF2F6` | `#0D131A` | `#0B0F14` / `#FFFFFF` |
| Rip Accent | `#56CCF2` | `#0284C7` | — |

## Vector Master Files (`brand/*.svg`)

Use SVGs wherever vector graphics are supported (web, Figma, Keynote, PowerPoint, Adobe Illustrator, LaTeX/Typst via SVG→PDF conversion).

| File | Variant | Best Used For |
| :--- | :--- | :--- |
| `ripcurrent-mark-dark.svg` | Transparent mark (light ink + cyan accent) | Dark slides, dark web headers, dark-theme banners |
| `ripcurrent-mark-light.svg` | Transparent mark (deep ink + ocean blue accent) | White documents, proposals, letterheads, light slides |
| `ripcurrent-mark-mono-black.svg` | Transparent 1-color black (`#0B0F14`) | Contracts, invoices, academic papers, B&W print, stamps |
| `ripcurrent-mark-mono-white.svg` | Transparent 1-color white (`#FFFFFF`) | Watermarks, dark photography overlays, merchandise |
| `ripcurrent-tile-dark.svg` | Rounded-square obsidian tile (`#070A0E`) | GitHub org avatar, LinkedIn company icon, app icons |
| `ripcurrent-tile-light.svg` | Rounded-square alabaster tile (`#F8F9FA`) | Light-mode avatar badges, partner directories |
| `ripcurrent-lockup-dark.svg` | Horizontal mark + `RipCurrent AI` (dark theme) | Dark keynote cover slides, website headers, dark banners |
| `ripcurrent-lockup-light.svg` | Horizontal mark + `RipCurrent AI` (light theme) | Proposals, email signatures, consulting decks, reports |
| `ripcurrent-lockup-mono-black.svg` | Horizontal mark + `RipCurrent AI` (1-color black) | Formal letterhead, contracts, monochrome print |

> **Typography note for lockup SVGs:** Wordmark SVGs reference `Inter` with system fallbacks (`Helvetica Neue`, `Arial`, `sans-serif`). If sharing with a tool that does not have `Inter` installed and exact wordmark metrics matter, use the high-resolution PNG lockups below.

## High-Resolution Raster Exports (`brand/png/*.png`)

Transparent-background PNGs exported directly from the vector masters for instant drop-in use across Office, email clients, and social platforms:

- **1024 × 1024 px Marks**: `ripcurrent-mark-dark-1024.png`, `ripcurrent-mark-light-1024.png`, `ripcurrent-mark-mono-black-1024.png`, `ripcurrent-mark-mono-white-1024.png`
- **1024 × 1024 px Rounded Tiles**: `ripcurrent-tile-dark-1024.png`, `ripcurrent-tile-light-1024.png`
- **1600 × 398 px Horizontal Lockups**: `ripcurrent-lockup-dark-1600.png`, `ripcurrent-lockup-light-1600.png`, `ripcurrent-lockup-mono-black-1600.png`

## Web & Favicon Files (Repository Root)

- `../favicon.svg` — Adaptive browser favicon (automatically switches between dark and light palettes via `prefers-color-scheme`)
- `../favicon-32x32.png` — 32×32 PNG fallback favicon
- `../apple-touch-icon.png` — 180×180 opaque dark tile for iOS/iPadOS home screen and Safari pinned tabs

## Quick Usage Guide

- **LinkedIn / GitHub / Google Workspace Avatar**: `png/ripcurrent-tile-dark-1024.png` (or `ripcurrent-tile-dark.svg`)
- **Email Signature (`contact@ripcurrentai.com`)**: `png/ripcurrent-lockup-light-1600.png` (sized to `160px–180px` wide)
- **Consulting Proposals & Light Decks**: `ripcurrent-lockup-light.svg` or `png/ripcurrent-lockup-light-1600.png`
- **Dark Decks & Technical Presentations**: `ripcurrent-lockup-dark.svg` or `png/ripcurrent-lockup-dark-1600.png`
- **Invoices / Contracts / Academic PDFs**: `ripcurrent-lockup-mono-black.svg` or `ripcurrent-mark-mono-black.svg`
