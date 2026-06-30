import Editable from '../components/Editable.jsx';
import { useBrand } from '../brands/BrandContext.jsx';

export default function CoverPage({ page, editable = true, onChange, onFocusField }) {
  const { theme: t, Logo } = useBrand();
  const E = (key, props) => (
    <Editable
      editable={editable}
      html={page[key]}
      onChange={(v) => onChange({ [key]: v })}
      onFocusField={onFocusField}
      {...props}
    />
  );
  return (
    <div
      style={{
        width: t.page.w,
        height: t.page.h,
        background: t.cover.gradient,
        position: 'relative',
        fontFamily: t.font,
      }}
    >
      <div style={{ position: 'absolute', left: 72, top: 300, right: 72 }}>
        {E('title', { placeholder: 'Project title', style: { fontSize: 60, fontWeight: t.headingWeight, lineHeight: 1.04, color: t.cover.fg, letterSpacing: '-0.015em' } })}
        {E('subtitle', { placeholder: 'Subtitle', style: { fontSize: 24, fontWeight: 700, color: t.cover.subFg, marginTop: 16 } })}
      </div>
      {E('date', { placeholder: 'Date', style: { position: 'absolute', left: 72, bottom: 60, fontSize: 22, fontWeight: 700, color: t.cover.fg } })}
      <div style={{ position: 'absolute', right: 61, bottom: 48 }}>
        <Logo mono height={32} />
      </div>
    </div>
  );
}
