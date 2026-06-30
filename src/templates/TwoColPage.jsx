import Editable from '../components/Editable.jsx';
import { useBrand } from '../brands/BrandContext.jsx';
import { lightWrap, headingStyle, bodyStyle } from './styles.js';
import { PageLogo } from './parts.jsx';

export default function TwoColPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t } = useBrand();
  return (
    <div style={lightWrap(t, false)}>
      <Editable editable={editable} tag="div" html={page.heading} onChange={(v) => onChange({ heading: v })} onFocusField={onFocusField} placeholder="Section title" style={headingStyle(t)} />
      <div style={{ marginTop: 40, display: 'flex', gap: 64 }}>
        <div style={{ flex: 1 }}>
          <Editable editable={editable} html={page.left} onChange={(v) => onChange({ left: v })} onFocusField={onFocusField} placeholder="Left column…" style={bodyStyle(t)} />
        </div>
        <div style={{ flex: 1 }}>
          <Editable editable={editable} html={page.right} onChange={(v) => onChange({ right: v })} onFocusField={onFocusField} placeholder="Right column…" style={bodyStyle(t)} />
        </div>
      </div>
      <PageLogo />
    </div>
  );
}
