#!/usr/bin/env node
// Import a proposal .json and render it straight to PDF — headless, no editor.
//
//   node cli/proposal-pdf.mjs <input.json> [output.pdf]
//   npm run pdf -- temp/my-proposal.json temp/my-proposal.pdf
//
// If [output.pdf] is omitted it's written next to the input (same name, .pdf).
// Builds the front-end automatically if no dist/ is present.

import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { renderProposalToPdf } from '../server/pdf.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}

const [inputArg, outputArg] = process.argv.slice(2);
if (!inputArg || inputArg === '-h' || inputArg === '--help') {
  console.log('Usage: node cli/proposal-pdf.mjs <input.json> [output.pdf]');
  process.exit(inputArg ? 0 : 1);
}

const inputPath = path.resolve(inputArg);
if (!fs.existsSync(inputPath)) fail(`Input not found: ${inputPath}`);

let proposal;
try {
  proposal = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
} catch (e) {
  fail(`Could not parse JSON: ${e.message}`);
}
if (!proposal || !Array.isArray(proposal.pages) || proposal.pages.length === 0) {
  fail('Not a proposal — expected an object with a non-empty "pages" array.');
}

const outputPath = outputArg
  ? path.resolve(outputArg)
  : inputPath.replace(/\.json$/i, '') + '.pdf';

// Ensure a production build exists (the PDF renders the built /print route).
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.log('No dist/ build found — running `npm run build`…');
  const r = spawnSync('npm', ['run', 'build'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) fail('Build failed.');
}

// Serve the built app on an ephemeral port so Puppeteer can load /print.
const app = express();
app.use(express.static(DIST));
app.get('*', (_req, res) => res.sendFile(path.join(DIST, 'index.html')));
const server = await new Promise((resolve) => {
  const s = app.listen(0, () => resolve(s));
});
const port = server.address().port;

try {
  const pdf = await renderProposalToPdf(proposal, { printBase: `http://localhost:${port}` });
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, pdf);
  console.log(`✓ ${proposal.name || 'proposal'} — ${proposal.pages.length} pages → ${outputPath} (${(pdf.length / 1024).toFixed(0)} KB)`);
} catch (e) {
  console.error(`✗ PDF export failed: ${e.message}`);
  process.exitCode = 1;
} finally {
  server.close();
}
