import { TEMPLATE_ORDER, TEMPLATES, MiniThumb } from '../templates/index.jsx';

// Modal template chooser.
export default function PagePicker({ onPick, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: '#06070caa', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: 620, maxWidth: '92vw', background: '#11121d', borderRadius: 16, padding: 24, boxShadow: '0 24px 70px rgba(0,0,0,.6)', border: '1px solid #20223a' }}
      >
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Add a page</div>
        <div style={{ fontSize: 13, color: '#9ea1bd', marginBottom: 18 }}>Pick a template. You can edit every word afterwards.</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {TEMPLATE_ORDER.map((type) => (
            <button
              key={type}
              className="tbtn btn-reset"
              onClick={() => onPick(type)}
              style={{ textAlign: 'left', padding: 14, borderRadius: 12, border: '1px solid #20223a', background: '#171826', display: 'flex', gap: 12, alignItems: 'center' }}
            >
              <div style={{ width: 56, height: 34, borderRadius: 6, flexShrink: 0, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px #ffffff14' }}>
                <MiniThumb type={type} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13.5, color: '#f5f6ff' }}>{TEMPLATES[type].name}</div>
                <div style={{ fontSize: 11.5, color: '#9ea1bd', marginTop: 2 }}>{TEMPLATES[type].blurb}</div>
              </div>
            </button>
          ))}
        </div>
        <button
          className="tbtn btn-reset"
          onClick={onClose}
          style={{ marginTop: 18, padding: '9px 16px', borderRadius: 10, border: '1px solid #2b2d43', background: 'transparent', color: '#9ea1bd', fontSize: 13 }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
