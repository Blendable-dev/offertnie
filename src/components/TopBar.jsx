import Editable from './Editable.jsx';
import AppLogo from './AppLogo.jsx';
import { BRAND_ORDER, BRANDS } from '../brands/index.js';

const tbWrap = { display: 'flex', alignItems: 'center', gap: 14, padding: '11px 18px', background: '#11121d', borderBottom: '1px solid #1c1d2b', flexShrink: 0 };

function exec(cmd) {
  document.execCommand(cmd, false, null);
}

function fmtBtn(label, title, cmd, extra) {
  return (
    <button
      className="tbtn btn-reset"
      title={title}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => exec(cmd)}
      style={{ minWidth: 34, height: 32, padding: '0 8px', borderRadius: 8, border: '1px solid #2b2d43', background: '#171826', color: '#d8d9e8', fontSize: 13, ...(extra || {}) }}
    >
      {label}
    </button>
  );
}

const ghost = { height: 34, padding: '0 14px', borderRadius: 9, border: '1px solid #2b2d43', background: 'transparent', color: '#d8d9e8', fontSize: 13, fontWeight: 500, display: 'inline-flex', alignItems: 'center' };

export default function TopBar({ proposal, onRename, onBack, onImport, onExportJSON, onExportPDF, exporting, brandId, onBrandChange }) {
  return (
    <div className="topbar" style={tbWrap}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        <button className="tbtn btn-reset" onClick={onBack} title="Back to library" style={{ ...ghost, padding: '0 12px' }}>← Library</button>
        <AppLogo size={17} />
        <div style={{ width: 1, height: 26, background: '#2b2d43' }} />
        <Editable
          html={proposal.name}
          placeholder="Proposal name"
          tag="div"
          onChange={(v) => onRename(v.replace(/<[^>]+>/g, ''))}
          style={{ fontWeight: 600, fontSize: 15, color: '#f5f6ff', minWidth: 120, maxWidth: 360, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
        />
      </div>
      <div className="fmtbar" style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
        {fmtBtn('B', 'Bold (⌘B)', 'bold', { fontWeight: 800 })}
        {fmtBtn('•—', 'Bullet list', 'insertUnorderedList')}
        {fmtBtn('1.', 'Numbered list', 'insertOrderedList')}
        <div style={{ width: 1, height: 22, background: '#2b2d43', margin: '0 4px' }} />
        <select
          value={brandId || 'blendable'}
          onChange={(e) => onBrandChange && onBrandChange(e.target.value)}
          title="Brand template"
          style={{ height: 34, padding: '0 8px', borderRadius: 9, border: '1px solid #2b2d43', background: '#171826', color: '#d8d9e8', fontSize: 13, fontFamily: 'inherit', cursor: 'pointer' }}
        >
          {BRAND_ORDER.map((id) => (
            <option key={id} value={id}>{BRANDS[id].name}</option>
          ))}
        </select>
        <label className="tbtn btn-reset" style={ghost}>
          Import JSON
          <input type="file" accept="application/json,.json" onChange={onImport} style={{ display: 'none' }} />
        </label>
        <button className="tbtn btn-reset" onClick={onExportJSON} style={ghost}>Export JSON</button>
        <button
          className="tbtn btn-reset"
          onClick={onExportPDF}
          disabled={exporting}
          style={{ height: 34, padding: '0 16px', borderRadius: 9, border: 'none', background: '#6b70de', color: '#fff', fontSize: 13, fontWeight: 600, opacity: exporting ? 0.6 : 1 }}
        >
          {exporting ? 'Exporting…' : 'Export PDF'}
        </button>
      </div>
    </div>
  );
}
