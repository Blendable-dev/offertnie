# Offertnie

A personal, locally-run tool to create branded proposals fast, from a templated
design. React + Vite front-end with inline editing, a multi-proposal library,
selectable brand templates, JSON import/export, and pixel-perfect PDF export via
a small Puppeteer-backed Node server.

## Quick start

```bash
npm install
npm run dev
```

- Editor: http://localhost:5173
- PDF server: http://localhost:3001 (started together by `npm run dev`)

> **PDF export needs the server running.** `npm run dev` runs both Vite and the
> Puppeteer server together. If you only run `vite`, everything works except
> **Export PDF**.

## How it works

- **Library** (`/`) — every proposal is saved locally in `localStorage`. Create
  new, load the sample, import a JSON file, or open / rename / duplicate /
  export / delete existing ones.
- **Editor** (`/edit/:id`) — inline rich-text editing (bold + bullet / numbered
  lists via the top toolbar), photo upload, add / reorder / duplicate / delete
  pages. Autosaves on every change.
- **Page types** — six reusable layouts you add from the page picker: `cover`,
  `oneCol`, `twoCol`, `overview`, `pricing`, `contact`. Their content is the same
  whatever the brand; the selected brand only controls how they look.
- **Brands** — each proposal has a **brand template** that themes the pages (logo,
  colors, gradients, card style). Pick one when creating a proposal, or switch it
  any time from the dropdown in the editor's top bar. Two brands ship today:
  **Blendable** and **Acme**. See "Creating a new brand template" below.
- **Export**
  - **JSON** — the full proposal (including base64 photos) as a `.json` config
    file you can re-import later or share.
  - **PDF** — `POST /api/pdf` renders the headless `/print` route in Puppeteer
    at 1320×743 per page and returns a multi-page PDF.

## Generate proposals with AI (Claude skill)

There's a Claude skill at [.claude/skills/write-proposal](.claude/skills/write-proposal)
that turns a brief into a finished proposal `.json`. In Claude Code, just ask:

> "Write a proposal for Acme — a customer portal, €14k"

It drafts the content, writes `temp/<client>.json`, and can render a PDF to check
it. The JSON imports directly in the editor (Import JSON).

## CLI — JSON → PDF (headless)

Render any proposal `.json` straight to PDF without opening the editor — handy for
scripts and AI agents:

```bash
npm run pdf -- examples/acme-customer-portal.json temp/acme.pdf
# output path optional — defaults to the input name with .pdf
npm run pdf -- examples/acme-customer-portal.json
```

It auto-builds the front-end if no `dist/` exists, serves it on an ephemeral
port, and renders via the same `/print` route the editor uses. The proposal JSON
schema is documented in
[.claude/skills/write-proposal/reference/proposal-schema.md](.claude/skills/write-proposal/reference/proposal-schema.md).

## Creating a new brand template

A brand controls the **look** of a proposal (logo, colors, gradients, fonts, card
style) — not the content. Brands live in `src/brands/<id>/` and all reuse the same
six page templates, so adding one is mostly a theme + a logo. To base a new brand
on a Figma file or a screenshot:

1. **Gather the brand's assets** from Figma (or the screenshot): the **logo**
   (ideally export it as SVG — colour + a white/mono version for the cover), the
   **primary gradient / colours**, the **accent colour**, and the **font**.
2. **Create `src/brands/<id>/`** with four files (copy `src/brands/acme/` as a
   starting point):
   - `theme.js` — colours, `cover.gradient`, `total.gradient`, `accent`,
     `headingWeight`, and the card treatment (`radius` / `shadow` / `border`).
     Match the values to the Figma styles.
   - `Logo.jsx` — a component taking `{ mono, height }`. Inline the exported SVG
     (see `src/brands/blendable/Logo.jsx`) or hand-build a small lockup like
     `src/brands/acme/Logo.jsx`. `mono` is the all-white version for the cover.
   - `defaults.js` — default contact name/email/phone + address for new pages.
   - `index.js` — exports `{ id, name, theme, Logo, defaults, templates: REGISTRY }`.
3. **Register it** in [src/brands/index.js](src/brands/index.js) — add it to
   `BRANDS` and `BRAND_ORDER`.
4. *(Optional)* For a layout that differs from the shared templates, write your
   own page component and put it in the brand's `templates` map instead of
   `REGISTRY` — it just needs to accept `{ page, editable, onChange, onFocusField }`
   and read theme via `useBrand()`.
5. **Test it**: create a proposal with the new brand (or set `"brand": "<id>"` in a
   JSON) and run `npm run pdf -- <file>.json` to check the PDF.

If the brand needs a **custom font**, drop the font file in `public/fonts/`, add an
`@font-face` to [src/styles/global.css](src/styles/global.css), and set
`theme.font` to it. (The shipped brands reuse the bundled Inter.)

## Examples

[`examples/`](examples/) holds ready-made proposal JSONs you can **Import JSON** in
the editor or render with `npm run pdf -- examples/<file>.json` — including the same
proposal on both the Blendable and Acme brands.

## `temp/`

Gitignored scratch space for proposals you're drafting or testing (the skill and
CLI default here). The folder is kept in git via `.gitkeep`; its contents are not.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite editor + Puppeteer server together (normal usage) |
| `npm run vite` | Front-end only (no PDF export) |
| `npm run server` | PDF server only |
| `npm run build` | Production build to `dist/` |
| `npm run pdf -- <in.json> [out.pdf]` | Render a proposal JSON to PDF (headless) |

## Standalone build (no Vite running)

```bash
npm run build
PRINT_URL=http://localhost:3001 npm run server
```

The server then serves the built app **and** generates PDFs from its own
`/print` route — open http://localhost:3001.

## Project layout

```
src/
  state/      schema.js (page model + sample), store.js (library + localStorage, brand per proposal)
  components/ Editable, Photo, AppLogo (tool name), TopBar, Sidebar, PagePicker, PageTools, BrandPicker
  templates/  the 6 theme-driven page components + index.jsx (registry) + styles.js
  brands/     BrandContext + index.js (registry) + <id>/{theme,Logo,defaults,index} — blendable, acme
  views/      LibraryView, EditorView, PrintView
  styles/     tokens.js (page size), global.css, print.css
  lib/        files.js (JSON download/read, PDF request)
server/
  index.js    Express + Puppeteer PDF endpoint
  pdf.js      shared proposal -> PDF renderer (used by server + CLI)
cli/
  proposal-pdf.mjs   headless JSON -> PDF command
.claude/skills/write-proposal/   Claude skill: brief -> proposal JSON
examples/         ready-made proposal JSONs (Blendable + Acme)
temp/             gitignored scratch proposals / PDFs
design/           original prototype, kept as reference
```
