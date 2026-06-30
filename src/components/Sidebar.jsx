import { TEMPLATES, pageLabel } from '../state/schema.js';

const sbWrap = { width: 248, flexShrink: 0, background: '#0f1019', borderRight: '1px solid #1c1d2b', display: 'flex', flexDirection: 'column', minHeight: 0 };

function thumbBg(type) {
  if (type === 'cover') return 'linear-gradient(120deg,#3b5be9,#9466f2)';
  if (type === 'pricing' || type === 'contact') return '#e9ebf2';
  return '#fff';
}

export default function Sidebar({ proposal, activePage, onSelect, onAdd }) {
  return (
    <div className="sidebar" style={sbWrap}>
      <div style={{ padding: '14px 14px 8px', fontSize: 11, fontWeight: 600, letterSpacing: '.07em', textTransform: 'uppercase', color: '#9ea1bd' }}>
        {`Pages · ${proposal.pages.length}`}
      </div>
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '0 8px' }}>
        {proposal.pages.map((pg, i) => {
          const active = pg.id === activePage;
          return (
            <div
              key={pg.id}
              className="pagelink"
              onClick={() => onSelect(pg.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 10, cursor: 'pointer', marginBottom: 4, background: active ? '#2b2d43' : 'transparent' }}
            >
              <div style={{ width: 26, height: 18, borderRadius: 4, flexShrink: 0, background: thumbBg(pg.type), boxShadow: 'inset 0 0 0 1px #00000018' }} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: active ? '#fff' : '#d8d9e8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pageLabel(pg)}</div>
                <div style={{ fontSize: 10.5, color: '#73788f' }}>{`${i + 1} · ${TEMPLATES[pg.type].name}`}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: 10, borderTop: '1px solid #1c1d2b' }}>
        <button
          className="tbtn btn-reset"
          onClick={onAdd}
          style={{ width: '100%', padding: '11px', borderRadius: 10, border: 'none', background: '#6b70de', color: '#fff', fontWeight: 600, fontSize: 13.5 }}
        >
          +  Add page
        </button>
      </div>
    </div>
  );
}
