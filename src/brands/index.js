import blendable from './blendable/index.js';
import acme from './acme/index.js';

// Brand registry. Add a new brand by creating src/brands/<id>/ (theme.js,
// Logo.jsx, defaults.js, index.js) and registering it here — see the README /
// AGENTS.md "Creating a new brand template" section.
export const BRANDS = { blendable, acme };
export const BRAND_ORDER = ['blendable', 'acme'];
export const DEFAULT_BRAND = 'blendable';

export function getBrand(id) {
  return BRANDS[id] || BRANDS[DEFAULT_BRAND];
}

export function listBrands() {
  return BRAND_ORDER.map((id) => BRANDS[id]);
}
