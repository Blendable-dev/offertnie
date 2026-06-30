import { listBrands } from '../brands/index.js';

// Modal shown before creating a new proposal — pick the brand template first.
export default function BrandPicker({ onPick, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: '#06070caa', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: 560, maxWidth: '92vw', background: '#11121d', borderRadius: 16, padding: 24, boxShadow: '0 24px 70px rgba(0,0,0,.6)', border: '1px solid #20223a' }}
      >
        <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Choose a brand template</div>
        <div style={{ fontSize: 13, color: '#9ea1bd', marginBottom: 18 }}>Sets the look of the proposal. You can switch it later in the editor.</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {listBrands().map((brand) => {
            const Logo = brand.Logo;
            return (
              <button
                key={brand.id}
                className="tbtn btn-reset"
                onClick={() => onPick(brand.id)}
                style={{ textAlign: 'left', padding: 0, borderRadius: 12, border: '1px solid #20223a', background: '#171826', overflow: 'hidden' }}
              >
                <div style={{ height: 90, background: brand.theme.cover.gradient, position: 'relative' }}>
                  <div style={{ position: 'absolute', left: 14, bottom: 12 }}>
                    <Logo mono height={20} />
                  </div>
                </div>
                <div style={{ padding: '12px 14px', fontWeight: 600, fontSize: 14, color: '#f5f6ff' }}>{brand.name}</div>
              </button>
            );
          })}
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
