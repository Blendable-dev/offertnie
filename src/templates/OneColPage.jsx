import Editable from '../components/Editable.jsx';
import { useBrand } from '../brands/BrandContext.jsx';
import { lightWrap, headingStyle, bodyStyle } from './styles.js';
import { PageLogo } from './parts.jsx';

export default function OneColPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t } = useBrand();
  return (
    <div style={lightWrap(t, false)}>
      <Editable editable={editable} tag="div" html={page.heading} onChange={(v) => onChange({ heading: v })} onFocusField={onFocusField} placeholder="Section title" style={headingStyle(t)} />
      <div style={{ marginTop: 40, width: 600 }}>
        <Editable editable={editable} html={page.body} onChange={(v) => onChange({ body: v })} onFocusField={onFocusField} placeholder="Write content…" style={bodyStyle(t)} />
      </div>
      <PageLogo />
    </div>
  );
}
