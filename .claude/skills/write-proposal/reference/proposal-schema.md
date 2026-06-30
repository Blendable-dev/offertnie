# Proposal JSON schema

A proposal is a single JSON object. It is exactly what the Proposal Builder
imports and what `cli/proposal-pdf.mjs` renders.

```jsonc
{
  "id": "abc1234",                 // any unique string; the tool regenerates if missing
  "name": "Client — Project Name", // shown in the library and used for filenames
  "brand": "blendable",            // brand template: "blendable" (default) or "acme"
  "updatedAt": 1730000000000,      // optional epoch ms; the tool sets it on edit
  "pages": [ /* page objects, in order */ ]
}
```

`brand` selects the visual template (logo, colours, fonts). Use `"blendable"`
unless the user asks for another brand; it only affects styling, not content.
Omitting it defaults to `blendable`.

## Rich text vs plain text

- **Rich-text fields** hold an HTML string. Allowed tags only:
  `<p>`, `<ul>`, `<ol>`, `<li>`, `<b>`, `<br>`. Wrap paragraphs in `<p>…</p>`.
  Use `<ul><li>…</li></ul>` for bullets, `<b>…</b>` for bold lead-ins.
  Escape literal `&` as `&amp;`.
- **Plain-text fields** (headings, titles, names, dates, totals) are short
  strings. Inline `<b>` is allowed but keep them to one line.

Each field below is marked **(rich)** or **(plain)**.

## Page types

Every page object needs a unique `id` (any short string) and a `type`.

### `cover` — gradient title page
```jsonc
{ "id": "p1", "type": "cover",
  "title": "Project name",                 // plain
  "subtitle": "Proposal - Company A & Company B", // plain
  "date": "20 January 2025" }              // plain
```

### `oneCol` — heading + one column
```jsonc
{ "id": "p2", "type": "oneCol",
  "heading": "Section title",  // plain
  "body": "<p>…</p>" }         // rich
```

### `twoCol` — heading + two columns
```jsonc
{ "id": "p3", "type": "twoCol",
  "heading": "Section title", // plain
  "left": "<p>…</p>",         // rich
  "right": "<p>…</p>" }       // rich
```

### `overview` — intro + key points + contact card (no big heading)
```jsonc
{ "id": "p4", "type": "overview",
  "left": "<p>Introduction…</p>",      // rich (left column)
  "rightHeading": "Business Objectives", // plain
  "right": "<ul><li>…</li></ul>",      // rich (right column)
  "contact": { "photo": "", "name": "Name — Role",
               "email": "name@company.com", "phone": "+31 (0)6 0000000" } }
```

### `pricing` — intro + work-package cards + gradient total bar
```jsonc
{ "id": "p5", "type": "pricing",
  "heading": "Pricing",          // plain
  "intro": "<p>…</p>",           // rich (left column)
  "cards": [                      // one card per work package
    { "id": "c1", "title": "Platform development", // title: plain
      "body": "<ul><li>…</li></ul>" }              // body: rich
  ],
  "totalLabel": "Totaal Ex. BTW.", // plain
  "totalValue": "€21.500,-" }      // plain — free text, NOT auto-computed
```

### `contact` — "Questions?" + contact card + address card
```jsonc
{ "id": "p6", "type": "contact",
  "heading": "Questions?",     // plain
  "body": "<p>…</p>",          // rich
  "contact": { "photo": "", "name": "Jochem Toolenaar",
               "email": "info@blendable.dev", "phone": "06 158 863 99" },
  "addressTitle": "Or visit us:",                 // plain
  "address": "<p>Street 1<br>0000AA City</p>" }   // rich
}
```

## Contact object

`contact` (on `overview` and `contact` pages):
```jsonc
{ "photo": "",  // "" for a blank circle, or a data URL / image path
  "name": "Jochem Toolenaar", "email": "info@blendable.dev", "phone": "06 158 863 99" }
```
Leave `photo` as `""` unless given an image. The Proposal Builder lets the user
upload a photo after import.

## Blendable defaults (use unless the brief says otherwise)

- Contact: **Jochem Toolenaar**, info@blendable.dev, 06 158 863 99
- Address: Vechtclub XL – Europalaan 2b, 3526KS Utrecht
- Cover subtitle pattern: `Proposal - Blendable & <Client>`
- Currency/total label in Dutch when the client is NL: `Totaal Ex. BTW.`

## Typical page order

`cover` → `overview` → one or more `oneCol`/`twoCol` sections → `pricing` → `contact`.
