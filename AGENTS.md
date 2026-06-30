# AGENTS.md

Guidance for AI agents working in this repo. Keep it accurate — update it when
the architecture changes.

## What this is

**Offertnie** — a personal, locally-run tool to create branded proposals from
templated designs (originally a Blendable tool; "Offertnie" is the product name
shown in the app chrome via `src/components/AppLogo.jsx`). React + Vite front-end
with inline editing and a multi-proposal library; a small Express + Puppeteer
server renders pixel-perfect PDFs. Everything is local (no auth, no backend DB);
proposals live in `localStorage` and are shared via JSON export.

The visual source of truth is the Figma file `5a9Ou5w5UNsNmxhpJYM34r` (Blendable).
The original self-contained prototype is kept for reference at
`design/Proposal generator tool/Proposal Builder.dc.html` — do not edit it.

## Run / build

```bash
npm install
npm run dev      # Vite editor :5173 + Puppeteer PDF server :3001 (normal usage)
npm run build    # production build -> dist/
npm run pdf -- <in.json> [out.pdf]   # headless JSON -> PDF
```

- **PDF export needs the server.** The editor's "Export PDF" POSTs to
  `http://localhost:3001/api/pdf`. `npm run dev` runs both processes together.
- There is **no test suite**. Verify changes by building and rendering: use the
  CLI or drive the `/print` route with Puppeteer and screenshot the result
  (see "Verifying visually").

## Architecture

```
src/
  state/
    schema.js     proposal model: TEMPLATES, blankPage(), sampleProposal(), slug()
    store.js      localStorage library + page ops, via useSyncExternalStore
  components/     Editable, Photo, AppLogo (tool name), TopBar, Sidebar, PagePicker, PageTools, BrandPicker
  templates/      the 6 page components (theme-driven) + index.jsx (registry) + styles.js
  brands/         BrandContext + brands/index.js registry + <id>/{theme,Logo,defaults,index}
  views/          LibraryView (/), EditorView (/edit/:id), PrintView (/print[/:id])
  styles/         tokens.js (PAGE_W/PAGE_H only), global.css, print.css
  lib/files.js    JSON download/read, PDF request to the server
  assets/         logo.svg, logo-mono.svg (?raw), contactPhoto.js (data URL)
server/
  index.js        Express; POST /api/pdf; serves dist/ in prod
  pdf.js          renderProposalToPdf() — shared by server + CLI
cli/proposal-pdf.mjs   headless JSON -> PDF (auto-builds, ephemeral static server)
.claude/skills/write-proposal/   skill: brief -> proposal JSON
examples/         tracked sample proposal JSONs (Blendable + Acme)
temp/             gitignored scratch proposals / PDFs
```

Routes: `/` library, `/edit/:id` editor, `/print` + `/print/:id` headless render.

## Critical constraints (don't break these)

1. **Page templates must render identically in the editor and in print.** They
   are pure components in `src/templates/` styled with **inline styles driven by
   the brand theme** (`useBrand().theme` + `src/templates/styles.js`) — not CSS
   classes — so the same render works inside Puppeteer with no external-CSS load
   race. Keep new template styling inline and theme-driven (no hardcoded brand
   colors/gradients/fonts — pull them from the theme so every brand stays correct).
2. **Editable fields have two modes.** `editable={true}` → contentEditable;
   `editable={false}` → static HTML (used by `PrintView`). Any new editable field
   must support both. Rich-text values are HTML strings limited to
   `<p> <ul> <ol> <li> <b> <br>`.
3. **The proposal JSON is the contract.** Field names and page `type` values
   (`cover`, `oneCol`, `twoCol`, `overview`, `pricing`, `contact`) must match
   across `schema.js`, the templates, the skill schema doc, and any JSON. Changing
   one means changing all of them. Canonical schema:
   `.claude/skills/write-proposal/reference/proposal-schema.md`.
4. **Logos are inlined SVGs** imported with `?raw` and recolored per variant; the
   two variants use **namespaced gradient ids** (`_color` / `_mono`) so they don't
   collide when both appear on a page. Don't reintroduce a shared id.
5. **Page size is fixed at 1320×743** (`PAGE_W`/`PAGE_H` in tokens, and the
   `@page` rule in `print.css`). PDF pages are `width:1320px height:743px margin:0`.
6. `pricing.totalValue` is **free text**, not computed. Keep it that way unless
   asked.
7. **Brands theme the pages, not the chrome.** Each proposal has a `brand` id; the
   `BrandProvider` (Editor/Print) supplies `{ theme, Logo, defaults, templates }`
   to the templates. App chrome (top bar, library) shows the tool name "Offertnie"
   via `src/components/AppLogo.jsx` — never a proposal brand's logo. Unknown/missing
   `brand` falls back to `blendable` (`getBrand`).

## Brands

A brand = `src/brands/<id>/` with `theme.js` (colors/gradients/font/card style),
`Logo.jsx` (`{ mono, height }`), `defaults.js` (contact/address), and `index.js`
(`{ id, name, theme, Logo, defaults, templates: REGISTRY }`), registered in
`src/brands/index.js`. All brands reuse the shared theme-driven templates; a brand
may override any page by putting a custom component in its `templates` map. Full
step-by-step (including pulling assets from Figma) is in the README under
"Creating a new brand template". `src/brands/acme/` is the simplest example to copy.

## Data / persistence

- localStorage key `blendable.proposals.v1` = `{ proposals: {id: proposal}, order: [id] }`.
  Old single-doc key `blendable.proposal.current.v1` is migrated on first load.
- Photos are stored inline as base64 data URLs on `contact.photo`, so exported
  JSON is self-contained. The default contact portrait lives in
  `src/assets/contactPhoto.js`.

## Conventions

- Match the surrounding style: small functional components, inline styles for
  page/template visuals, plain CSS only for app chrome and print.
- ESM everywhere (`"type": "module"`). No TypeScript.
- Keep components focused and files small; the templates are deliberately one file
  per page type.

## Verifying visually

Render the `/print` route headless and screenshot it (this is how the existing
work was checked). Build first, serve `dist/`, inject `window.__PROPOSAL__`, go to
`/print`, await `document.fonts.ready`, screenshot each `.print-page`. The CLI
(`cli/proposal-pdf.mjs`) already wires up the static-serve + Puppeteer flow — copy
its setup for ad-hoc checks. Compare against the Figma frames before claiming a
template matches.
