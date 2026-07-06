import Editable from '../components/Editable.jsx';
import Photo from '../components/Photo.jsx';
import { useBrand } from '../brands/BrandContext.jsx';

// Bottom-right brand logo on light pages.
export function PageLogo() {
  const { Logo } = useBrand();
  return (
    <div style={{ position: 'absolute', right: 61, bottom: 48 }}>
      <Logo height={32} />
    </div>
  );
}

// Photo + name/email/phone card. `grey` flattens it (used inside the overview).
export function ContactCard({ contact, onChange, onFocusField, editable, grey }) {
  const { theme: t } = useBrand();
  const c = contact || {};
  const setContact = (sub) => onChange({ contact: { ...c, ...sub } });
  return (
    <div
      className="pcard"
      style={{
        display: 'flex',
        gap: 20,
        alignItems: 'center',
        background: grey ? t.contactCard.greyBg : '#ffffff',
        borderRadius: t.contactCard.radius,
        padding: '22px 26px',
        boxShadow: grey ? 'none' : t.contactCard.shadow,
        border: grey ? 'none' : t.contactCard.border,
      }}
    >
      <Photo src={c.photo} size={74} editable={editable} onChange={(v) => setContact({ photo: v })} />
      <div style={{ lineHeight: 1.45 }}>
        <Editable editable={editable} html={c.name} onChange={(v) => setContact({ name: v })} onFocusField={onFocusField} placeholder="Name — role" style={{ fontWeight: 700, fontSize: 19, color: t.ink }} />
        <Editable editable={editable} html={c.email} onChange={(v) => setContact({ email: v })} onFocusField={onFocusField} placeholder="email" style={{ fontSize: 16, color: t.body }} />
        <Editable editable={editable} html={c.phone} onChange={(v) => setContact({ phone: v })} onFocusField={onFocusField} placeholder="phone" style={{ fontSize: 16, color: t.body }} />
      </div>
    </div>
  );
}
