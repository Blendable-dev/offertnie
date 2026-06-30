---
name: write-proposal
description: Use when the user wants to create a new Blendable proposal or offerte — e.g. "write a proposal for <client>", "maak een offerte", "draft a proposal", "new proposal", or pastes a project brief / SRD to turn into a proposal. Produces a finished proposal .json that imports into the Proposal Builder and can be rendered to PDF.
---

# Write a Blendable proposal

## Overview

Turn a project brief into a **finished proposal `.json`** — the exact config the
Proposal Builder imports and `cli/proposal-pdf.mjs` renders to PDF. The output is
a data file, not prose: every page is filled with real, client-specific content.

## Workflow

1. **Gather the brief.** You need: client name, project/title, the problem and
   goals, scope (what's included / out of scope), and pricing. If the user pasted
   a brief or SRD, mine it. Ask only for what's genuinely missing (especially the
   price). Use the Blendable defaults for contact/address unless told otherwise.

2. **Read the schema.** Load `reference/proposal-schema.md` (in this skill folder)
   for the exact page types, fields, and the rich-text vs plain-text rules. Do not
   guess field names — they must match exactly or the import fails.

3. **Plan the pages**, typically:
   `cover` → `overview` → `oneCol`/`twoCol` sections → `pricing` → `contact`.
   One section page per major theme (scope, architecture, phases, testing, etc.).

4. **Write the content.** Real sentences, not placeholders. Rich-text fields are
   HTML (`<p>`, `<ul><li>`, `<b>`, `<br>`). Bold the lead-in of each bullet.
   `pricing.totalValue` is free text you set (e.g. `€21.500,-`) — it is NOT
   computed.

5. **Save the file** to `temp/<client-slug>.json` (the `temp/` folder is
   gitignored scratch space). Pretty-print the JSON. Give the proposal a clear
   `name` like `"Client — Project"`.

6. **Render a PDF to check it** (optional but recommended):
   ```bash
   npm run pdf -- temp/<client-slug>.json temp/<client-slug>.pdf
   ```
   This validates the JSON and produces a PDF. Report both paths to the user; they
   can also import the `.json` directly in the Proposal Builder.

## Rules

- Field names and page `type` values must match the schema **exactly**.
- Every page and every pricing card needs a unique `id` (any short string).
- Escape literal `&` as `&amp;` inside rich-text strings.
- Only the allowed tags (`<p> <ul> <ol> <li> <b> <br>`) — no headings, links,
  styles, or classes inside rich text.
- Don't invent prices or scope. If pricing isn't given, ask.

## Validate before finishing

The JSON must parse and have a non-empty `pages` array where each page's `type`
is one of: `cover`, `oneCol`, `twoCol`, `overview`, `pricing`, `contact`. The
`npm run pdf` step fails loudly if anything is malformed — run it.
