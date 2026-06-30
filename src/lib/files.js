import { slug } from '../state/schema.js';

// When running under the Vite dev server, the Puppeteer API lives on :3001.
// When the build is served by Express, the API is same-origin.
const API_BASE = typeof window !== 'undefined' && window.location.port === '5173'
  ? 'http://localhost:3001'
  : '';

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function downloadJSON(proposal) {
  const blob = new Blob([JSON.stringify(proposal, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `${slug(proposal.name)}.json`);
}

export function readJSONFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      try {
        resolve(JSON.parse(r.result));
      } catch (e) {
        reject(new Error('Could not read that file as JSON.'));
      }
    };
    r.onerror = () => reject(new Error('Could not read file.'));
    r.readAsText(file);
  });
}

export async function downloadPDF(proposal) {
  const res = await fetch(`${API_BASE}/api/pdf`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ proposal }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(`PDF export failed (${res.status}). ${msg}`);
  }
  const blob = await res.blob();
  triggerDownload(blob, `${slug(proposal.name)}.pdf`);
}
