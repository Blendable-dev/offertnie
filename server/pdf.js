import puppeteer from 'puppeteer';

// Render a proposal to a PDF buffer by driving the headless /print route.
// `printBase` is the origin serving the built app (e.g. http://localhost:3001).
// Pass a shared `browser` to reuse one instance (the server does this); omit it
// and a throwaway browser is launched and closed for a single render (the CLI).
export async function renderProposalToPdf(proposal, { printBase, browser } = {}) {
  if (!proposal || !Array.isArray(proposal.pages) || proposal.pages.length === 0) {
    throw new Error('Invalid proposal: expected a { pages: [...] } object.');
  }
  if (!printBase) throw new Error('renderProposalToPdf requires a printBase URL.');

  const ownBrowser = !browser;
  const b = browser || (await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  }));

  let page;
  try {
    page = await b.newPage();
    // Inject the proposal before any app script runs.
    await page.evaluateOnNewDocument((data) => { window.__PROPOSAL__ = data; }, proposal);
    await page.goto(`${printBase}/print`, { waitUntil: 'networkidle0' });
    await page.emulateMediaType('print');
    await page.evaluate(() => document.fonts && document.fonts.ready);

    const pdf = await page.pdf({
      printBackground: true,
      width: '1320px',
      height: '743px',
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      pageRanges: `1-${proposal.pages.length}`,
    });
    return Buffer.from(pdf);
  } finally {
    if (page) await page.close().catch(() => {});
    if (ownBrowser) await b.close().catch(() => {});
  }
}
