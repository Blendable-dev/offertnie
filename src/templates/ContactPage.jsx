import Editable from '../components/Editable.jsx';
import { useBrand } from '../brands/BrandContext.jsx';
import { lightWrap, headingStyle, bodyStyle } from './styles.js';
import { ContactCard, PageLogo } from './parts.jsx';

export default function ContactPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t } = useBrand();
  return (
    <div style={lightWrap(t, true)}>
      <PageLogo />
      <div style={{ display: 'flex', gap: 56 }}>
        <div style={{ width: 430, flexShrink: 0 }}>
          <Editable editable={editable} tag="div" html={page.heading} onChange={(v) => onChange({ heading: v })} onFocusField={onFocusField} placeholder="Questions?" style={headingStyle(t)} />
          <div style={{ marginTop: 22 }}>
            <Editable editable={editable} html={page.body} onChange={(v) => onChange({ body: v })} onFocusField={onFocusField} placeholder="Message…" style={bodyStyle(t)} />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, paddingTop: 6 }}>
          <ContactCard contact={page.contact} onChange={onChange} onFocusField={onFocusField} editable={editable} />
          <div className="pcard" style={{ background: t.card.bg, borderRadius: t.contactCard.radius, padding: '22px 26px', boxShadow: t.contactCard.shadow, border: t.contactCard.border }}>
            <Editable editable={editable} tag="div" html={page.addressTitle} onChange={(v) => onChange({ addressTitle: v })} onFocusField={onFocusField} placeholder="Or visit us:" style={{ fontWeight: 700, fontSize: 17, color: t.ink, marginBottom: 6 }} />
            <Editable editable={editable} html={page.address} onChange={(v) => onChange({ address: v })} onFocusField={onFocusField} placeholder="Address…" style={{ fontSize: 16, lineHeight: 1.5, color: t.body }} />
          </div>
        </div>
      </div>
    </div>
  );
}
