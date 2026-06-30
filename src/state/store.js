import { useSyncExternalStore } from 'react';
import { newProposal, sampleProposal, uid } from './schema.js';

const KEY = 'blendable.proposals.v1';
const OLD_KEY = 'blendable.proposal.current.v1';

// ---- persistence ----------------------------------------------------------
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && data.proposals && Array.isArray(data.order)) return data;
    }
  } catch (e) { /* ignore */ }

  // Migrate a single-document store from the prototype, if present.
  try {
    const oldRaw = localStorage.getItem(OLD_KEY);
    if (oldRaw) {
      const p = JSON.parse(oldRaw);
      if (p && p.pages) {
        if (!p.id) p.id = uid();
        if (!p.updatedAt) p.updatedAt = Date.now();
        return { proposals: { [p.id]: p }, order: [p.id] };
      }
    }
  } catch (e) { /* ignore */ }

  return { proposals: {}, order: [] };
}

let state = load();
const listeners = new Set();

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}
function emit() {
  persist();
  listeners.forEach((l) => l());
}
function setState(next) {
  state = next;
  emit();
}
function subscribe(l) {
  listeners.add(l);
  return () => listeners.delete(l);
}

// ---- selectors / hooks -----------------------------------------------------
export function useStore() {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

// Proposals sorted by most recently updated.
export function useLibrary() {
  const s = useStore();
  return s.order
    .map((id) => s.proposals[id])
    .filter(Boolean)
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function useProposal(id) {
  const s = useStore();
  return id ? s.proposals[id] || null : null;
}

export function getProposal(id) {
  return state.proposals[id] || null;
}

// ---- library actions -------------------------------------------------------
function put(p) {
  p.updatedAt = Date.now();
  const exists = !!state.proposals[p.id];
  setState({
    proposals: { ...state.proposals, [p.id]: p },
    order: exists ? state.order : [...state.order, p.id],
  });
  return p.id;
}

export function createProposal({ brand = 'blendable', sample = false } = {}) {
  const p = sample ? sampleProposal() : newProposal(undefined, brand);
  return put(p);
}

export function importProposal(obj) {
  if (!obj || !obj.pages) throw new Error('Not a proposal JSON');
  const p = { ...obj };
  if (!p.id || state.proposals[p.id]) p.id = uid(); // avoid clobbering an existing id
  if (!p.name) p.name = 'Imported proposal';
  if (!p.brand) p.brand = 'blendable'; // older exports predate brands
  return put(p);
}

export function setBrand(id, brand) {
  const p = state.proposals[id];
  if (!p) return;
  put({ ...p, brand });
}

export function duplicateProposal(id) {
  const src = state.proposals[id];
  if (!src) return null;
  const copy = JSON.parse(JSON.stringify(src));
  copy.id = uid();
  copy.name = `${src.name} (copy)`;
  copy.pages = copy.pages.map((pg) => {
    const np = { ...pg, id: uid() };
    if (np.cards) np.cards = np.cards.map((c) => ({ ...c, id: uid() }));
    return np;
  });
  return put(copy);
}

export function removeProposal(id) {
  const proposals = { ...state.proposals };
  delete proposals[id];
  setState({ proposals, order: state.order.filter((x) => x !== id) });
}

export function renameProposal(id, name) {
  const p = state.proposals[id];
  if (!p) return;
  put({ ...p, name });
}

// ---- page-level edits (operate on one proposal) ---------------------------
function update(id, updater) {
  const p = state.proposals[id];
  if (!p) return;
  put(updater(p));
}

export function updatePage(id, pageId, patch) {
  update(id, (p) => ({ ...p, pages: p.pages.map((pg) => (pg.id === pageId ? { ...pg, ...patch } : pg)) }));
}

export function addPage(id, page) {
  update(id, (p) => ({ ...p, pages: [...p.pages, page] }));
}

export function deletePage(id, pageId) {
  update(id, (p) => ({ ...p, pages: p.pages.filter((pg) => pg.id !== pageId) }));
}

export function duplicatePage(id, pageId) {
  update(id, (p) => {
    const i = p.pages.findIndex((pg) => pg.id === pageId);
    if (i < 0) return p;
    const copy = JSON.parse(JSON.stringify(p.pages[i]));
    copy.id = uid();
    if (copy.cards) copy.cards = copy.cards.map((c) => ({ ...c, id: uid() }));
    const pages = [...p.pages];
    pages.splice(i + 1, 0, copy);
    return { ...p, pages };
  });
}

export function movePage(id, pageId, dir) {
  update(id, (p) => {
    const i = p.pages.findIndex((pg) => pg.id === pageId);
    const j = i + dir;
    if (j < 0 || j >= p.pages.length) return p;
    const pages = [...p.pages];
    const [x] = pages.splice(i, 1);
    pages.splice(j, 0, x);
    return { ...p, pages };
  });
}
