import express from 'express';
import cors from 'cors';
import puppeteer from 'puppeteer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { renderProposalToPdf } from './pdf.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
// Where Puppeteer loads the headless /print route. In dev this is the Vite dev
// server; for a standalone build, set PRINT_URL to this server's own origin.
const PRINT_BASE = process.env.PRINT_URL || 'http://localhost:5173';
const DIST = path.join(__dirname, '..', 'dist');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' })); // base64 photos can be large

// Serve the production build (when present) so the app + /print can run without Vite.
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST));
}

let browserPromise = null;
function getBrowser() {
  if (!browserPromise) {
    browserPromise = puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
  }
  return browserPromise;
}

app.post('/api/pdf', async (req, res) => {
  const { proposal } = req.body || {};
  if (!proposal || !Array.isArray(proposal.pages)) {
    return res.status(400).send('Missing or invalid proposal.');
  }

  try {
    const browser = await getBrowser();
    const pdf = await renderProposalToPdf(proposal, { printBase: PRINT_BASE, browser });
    res.setHeader('Content-Type', 'application/pdf');
    res.send(pdf);
  } catch (err) {
    console.error('PDF export failed:', err);
    res.status(500).send(String(err && err.message ? err.message : err));
  }
});

// SPA fallback for the built app (so /print/:id deep links work in prod).
if (fs.existsSync(DIST)) {
  app.get('*', (req, res) => res.sendFile(path.join(DIST, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`PDF server on http://localhost:${PORT}  (print base: ${PRINT_BASE})`);
});
