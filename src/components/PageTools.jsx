// Per-page overlay (top-right of each canvas slot): reorder / duplicate / delete.
export default function PageTools({ onUp, onDown, onDuplicate, onDelete, canDelete }) {
  const btn = (label, title, fn, danger) => (
    <button
      className="tbtn btn-reset"
      title={title}
      onClick={(e) => { e.stopPropagation(); fn(); }}
      style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: '#171826ee', color: danger ? '#ff8a8a' : '#d8d9e8', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(6px)' }}
    >
      {label}
    </button>
  );
  return (
    <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 6, zIndex: 5 }}>
      {btn('↑', 'Move up', onUp)}
      {btn('↓', 'Move down', onDown)}
      {btn('⧉', 'Duplicate', onDuplicate)}
      {canDelete ? btn('✕', 'Delete page', onDelete, true) : null}
    </div>
  );
}
