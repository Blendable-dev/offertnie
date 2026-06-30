import Editable from '../components/Editable.jsx';
import { useBrand } from '../brands/BrandContext.jsx';
import { lightWrap, bodyStyle } from './styles.js';
import { PageLogo, ContactCard } from './parts.jsx';

export default function OverviewPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t } = useBrand();
  return (
    <div style={lightWrap(t, false)}>
      <div style={{ display: 'flex', gap: 64, marginTop: 8 }}>
        <div style={{ flex: 1 }}>
          <Editable editable={editable} html={page.left} onChange={(v) => onChange({ left: v })} onFocusField={onFocusField} placeholder="Introduction…" style={bodyStyle(t)} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Editable editable={editable} tag="div" html={page.rightHeading} onChange={(v) => onChange({ rightHeading: v })} onFocusField={onFocusField} placeholder="Heading" style={{ fontSize: 24, fontWeight: t.headingWeight, color: t.ink, marginBottom: 14 }} />
          <Editable editable={editable} html={page.right} onChange={(v) => onChange({ right: v })} onFocusField={onFocusField} placeholder="Points…" style={bodyStyle(t)} />
          <div style={{ marginTop: 'auto', paddingTop: 24 }}>
            <ContactCard contact={page.contact} onChange={onChange} onFocusField={onFocusField} editable={editable} grey />
          </div>
        </div>
      </div>
      <PageLogo />
    </div>
  );
}
