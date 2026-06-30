import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppLogo from '../components/AppLogo.jsx';
import BrandPicker from '../components/BrandPicker.jsx';
import { getBrand } from '../brands/index.js';
import {
  useLibrary, createProposal, duplicateProposal, removeProposal,
  renameProposal, importProposal,
} from '../state/store.js';
import { downloadJSON, readJSONFile } from '../lib/files.js';

function timeAgo(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

const ghost = { padding: '8px 14px', borderRadius: 9, border: '1px solid #2b2d43', background: 'transparent', color: '#d8d9e8', fontSize: 13, fontWeight: 500 };

export default function LibraryView() {
  const navigate = useNavigate();
  const proposals = useLibrary();
  const [showBrandPicker, setShowBrandPicker] = useState(false);

  const onLoadSample = () => navigate(`/edit/${createProposal({ sample: true })}`);
  const onPickBrand = (brand) => {
    setShowBrandPicker(false);
    navigate(`/edit/${createProposal({ brand })}`);
  };

  const onImport = async (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      navigate(`/edit/${importProposal(await readJSONFile(f))}`);
    } catch (err) {
      alert(err.message || 'Could not import that file.');
    }
  };

  const onRename = (p) => {
    const name = prompt('Rename proposal', p.name);
    if (name != null && name.trim()) renameProposal(p.id, name.trim());
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0c0d16', color: '#f5f6ff' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 28px', borderBottom: '1px solid #1c1d2b' }}>
        <AppLogo size={20} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <label className="tbtn btn-reset" style={ghost}>
            Import JSON
            <input type="file" accept="application/json,.json" onChange={onImport} style={{ display: 'none' }} />
          </label>
          <button className="tbtn btn-reset" onClick={onLoadSample} style={ghost}>Load sample</button>
          <button className="tbtn btn-reset" onClick={() => setShowBrandPicker(true)} style={{ padding: '8px 16px', borderRadius: 9, border: 'none', background: '#6b70de', color: '#fff', fontSize: 13, fontWeight: 600 }}>+ New proposal</button>
        </div>
      </div>

      <div style={{ padding: '28px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: '#9ea1bd', marginBottom: 16 }}>
          {`Proposals · ${proposals.length}`}
        </div>

        {proposals.length === 0 ? (
          <div style={{ padding: '60px 0', textAlign: 'center', color: '#73788f' }}>
            <div style={{ fontSize: 16, marginBottom: 8 }}>No proposals yet.</div>
            <div style={{ fontSize: 13 }}>Create a new one, load the sample, or import a JSON file.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 18 }}>
            {proposals.map((p) => {
              const brand = getBrand(p.brand);
              const BrandLogo = brand.Logo;
              return (
              <div key={p.id} style={{ background: '#11121d', border: '1px solid #20223a', borderRadius: 14, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <button
                  className="btn-reset"
                  onClick={() => navigate(`/edit/${p.id}`)}
                  style={{ border: 'none', padding: 0, background: 'transparent', textAlign: 'left' }}
                >
                  <div style={{ aspectRatio: '1320 / 743', background: brand.theme.cover.gradient, position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 18, bottom: 20, fontSize: 15, fontWeight: 700, color: '#fff', maxWidth: '80%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                    <div style={{ position: 'absolute', right: 14, bottom: 16 }}><BrandLogo mono height={15} /></div>
                  </div>
                </button>
                <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div>
                    <div style={{ fontSize: 11.5, color: '#73788f' }}>{`${brand.name} · ${p.pages.length} pages · ${timeAgo(p.updatedAt)}`}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button className="tbtn btn-reset" onClick={() => navigate(`/edit/${p.id}`)} style={{ ...ghost, padding: '6px 10px', fontSize: 12 }}>Open</button>
                    <button className="tbtn btn-reset" onClick={() => onRename(p)} style={{ ...ghost, padding: '6px 10px', fontSize: 12 }}>Rename</button>
                    <button className="tbtn btn-reset" onClick={() => duplicateProposal(p.id)} style={{ ...ghost, padding: '6px 10px', fontSize: 12 }}>Duplicate</button>
                    <button className="tbtn btn-reset" onClick={() => downloadJSON(p)} style={{ ...ghost, padding: '6px 10px', fontSize: 12 }}>Export</button>
                    <button className="tbtn btn-reset" onClick={() => { if (confirm(`Delete "${p.name}"?`)) removeProposal(p.id); }} style={{ ...ghost, padding: '6px 10px', fontSize: 12, color: '#ff8a8a', borderColor: '#3a2330' }}>Delete</button>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>
      {showBrandPicker && <BrandPicker onPick={onPickBrand} onClose={() => setShowBrandPicker(false)} />}
    </div>
  );
}
