import Editable from '../components/Editable.jsx';
import { uid } from '../state/schema.js';
import { useBrand } from '../brands/BrandContext.jsx';
import { lightWrap, headingStyle, bodyStyle } from './styles.js';

export default function PricingPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t } = useBrand();
  const cards = page.cards || [];
  const updateCard = (cid, patch) =>
    onChange({ cards: cards.map((c) => (c.id === cid ? { ...c, ...patch } : c)) });
  const addCard = () =>
    onChange({ cards: [...cards, { id: uid(), title: 'New work package', body: '<ul><li>Description</li></ul>' }] });
  const removeCard = (cid) => onChange({ cards: cards.filter((c) => c.id !== cid) });

  const cardStyle = { position: 'relative', background: t.card.bg, borderRadius: t.card.radius, padding: '20px 26px', boxShadow: t.card.shadow, border: t.card.border };

  return (
    <div style={lightWrap(t, true)}>
      <div style={{ display: 'flex', gap: 56 }}>
        <div style={{ width: 420, flexShrink: 0 }}>
          <Editable editable={editable} tag="div" html={page.heading} onChange={(v) => onChange({ heading: v })} onFocusField={onFocusField} placeholder="Pricing" style={headingStyle(t)} />
          <div style={{ marginTop: 28 }}>
            <Editable editable={editable} html={page.intro} onChange={(v) => onChange({ intro: v })} onFocusField={onFocusField} placeholder="Intro…" style={bodyStyle(t)} />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {cards.map((c) => (
            <div key={c.id} className="pcard" style={cardStyle}>
              <Editable editable={editable} html={c.title} onChange={(v) => updateCard(c.id, { title: v })} onFocusField={onFocusField} placeholder="Work package" style={{ fontWeight: 700, fontSize: 21, color: t.ink, marginBottom: 6 }} />
              <Editable editable={editable} html={c.body} onChange={(v) => updateCard(c.id, { body: v })} onFocusField={onFocusField} placeholder="Details…" style={{ fontSize: 16, lineHeight: 1.5, color: t.body }} />
              {editable && (
                <button
                  className="tbtn btn-reset"
                  title="Remove card"
                  onClick={() => removeCard(c.id)}
                  style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, borderRadius: 6, border: 'none', background: t.pageBgAlt, color: '#9098a8', fontSize: 13 }}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          {editable && (
            <button
              className="tbtn btn-reset"
              onClick={addCard}
              style={{ alignSelf: 'flex-start', padding: '8px 14px', borderRadius: 10, border: `1.5px dashed ${t.accent}`, background: 'transparent', color: t.accent, fontWeight: 600, fontSize: 14 }}
            >
              + Add work package
            </button>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, background: t.total.gradient, borderRadius: t.total.radius, padding: '20px 28px', marginTop: 4 }}>
            <Editable editable={editable} html={page.totalLabel} onChange={(v) => onChange({ totalLabel: v })} onFocusField={onFocusField} placeholder="Total" style={{ fontWeight: 700, fontSize: 21, color: t.total.fg }} />
            <Editable editable={editable} html={page.totalValue} onChange={(v) => onChange({ totalValue: v })} onFocusField={onFocusField} placeholder="€0,-" style={{ fontWeight: 700, fontSize: 21, color: t.total.fg, textAlign: 'right' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
