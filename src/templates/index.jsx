import CoverPage from './CoverPage.jsx';
import OneColPage from './OneColPage.jsx';
import TwoColPage from './TwoColPage.jsx';
import OverviewPage from './OverviewPage.jsx';
import PricingPage from './PricingPage.jsx';
import ContactPage from './ContactPage.jsx';
import { TEMPLATES, TEMPLATE_ORDER } from '../state/schema.js';
import { useBrand } from '../brands/BrandContext.jsx';

export const REGISTRY = {
  cover: CoverPage,
  oneCol: OneColPage,
  twoCol: TwoColPage,
  overview: OverviewPage,
  pricing: PricingPage,
  contact: ContactPage,
};

// Renders a single proposal page by type, using the active brand's template set
// (falls back to the shared registry). Must be used inside a <BrandProvider>.
export function PageRenderer({ page, editable = true, onChange, onFocusField }) {
  const { templates } = useBrand();
  const Comp = (templates && templates[page.type]) || REGISTRY[page.type];
  if (!Comp) return null;
  return <Comp page={page} editable={editable} onChange={onChange} onFocusField={onFocusField} />;
}

export { TEMPLATES, TEMPLATE_ORDER };

// Mini thumbnail for the picker / library — ported from the prototype miniThumb.
export function MiniThumb({ type }) {
  const base = { width: '100%', height: '100%', position: 'relative' };
  const dot = (l, t, w, k) => <div key={k} style={{ position: 'absolute', left: l, top: t, width: w, height: 2.4, background: '#c9ccd6', borderRadius: 2 }} />;
  const card = (l, t, w, hh, k) => <div key={k} style={{ position: 'absolute', left: l, top: t, width: w, height: hh, background: '#fff', borderRadius: 3, boxShadow: 'inset 0 0 0 1px #00000010' }} />;

  if (type === 'cover') {
    return (
      <div style={{ ...base, background: 'linear-gradient(120deg,#3b5be9,#9466f2)' }}>
        <div style={{ position: 'absolute', left: 6, bottom: 8, width: 28, height: 4, background: '#fff', borderRadius: 2 }} />
        <div style={{ position: 'absolute', left: 6, bottom: 15, width: 20, height: 3, background: '#ffffffcc', borderRadius: 2 }} />
      </div>
    );
  }
  const grey = type === 'pricing' || type === 'contact';
  const kids = [];
  if (type !== 'overview') kids.push(<div key="hd" style={{ position: 'absolute', left: 6, top: 6, width: 18, height: 4, background: '#16171d', borderRadius: 2 }} />);
  if (type === 'oneCol') kids.push(dot(6, 16, 22, 'a'), dot(6, 21, 18, 'b'), dot(6, 26, 20, 'c'));
  if (type === 'twoCol') kids.push(dot(6, 16, 18, 'a'), dot(6, 21, 15, 'b'), dot(31, 16, 18, 'c'), dot(31, 21, 15, 'd'));
  if (type === 'overview') kids.push(dot(6, 8, 18, 'a'), dot(6, 13, 15, 'b'), card(30, 7, 20, 14, 'c'));
  if (type === 'pricing') kids.push(card(28, 6, 22, 7, 'a'), card(28, 15, 22, 7, 'b'), <div key="tot" style={{ position: 'absolute', left: 28, top: 24, width: 22, height: 5, background: 'linear-gradient(90deg,#3a5be8,#7b5ce0)', borderRadius: 2 }} />);
  if (type === 'contact') kids.push(dot(6, 16, 16, 'a'), card(30, 8, 20, 9, 'b'), card(30, 20, 20, 9, 'c'));
  return <div style={{ ...base, background: grey ? '#eceef3' : '#fff' }}>{kids}</div>;
}
