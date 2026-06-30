import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar.jsx';
import Sidebar from '../components/Sidebar.jsx';
import PagePicker from '../components/PagePicker.jsx';
import PageTools from '../components/PageTools.jsx';
import { PageRenderer } from '../templates/index.jsx';
import { PAGE_W, PAGE_H } from '../styles/tokens.js';
import { blankPage } from '../state/schema.js';
import { getBrand } from '../brands/index.js';
import { BrandProvider } from '../brands/BrandContext.jsx';
import {
  useProposal, renameProposal, updatePage, addPage, deletePage,
  duplicatePage, movePage, importProposal, setBrand,
} from '../state/store.js';
import { downloadJSON, readJSONFile, downloadPDF } from '../lib/files.js';

export default function EditorView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const proposal = useProposal(id);

  const [scale, setScale] = useState(0.62);
  const [showPicker, setShowPicker] = useState(false);
  const [activePage, setActivePage] = useState(null);
  const [exporting, setExporting] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (proposal && !activePage && proposal.pages[0]) setActivePage(proposal.pages[0].id);
  }, [proposal, activePage]);

  const fit = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const avail = el.clientWidth - 96;
    const s = Math.min(1, Math.max(0.25, avail / PAGE_W));
    setScale((prev) => (Math.abs(s - prev) > 0.005 ? s : prev));
  }, []);

  useEffect(() => {
    fit();
    const ro = new ResizeObserver(fit);
    if (scrollRef.current) ro.observe(scrollRef.current);
    window.addEventListener('resize', fit);
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, [fit]);

  if (!proposal) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
        <div>Proposal not found.</div>
        <button className="btn-reset" onClick={() => navigate('/')} style={{ padding: '8px 16px', borderRadius: 9, border: '1px solid #2b2d43', background: 'transparent', color: '#d8d9e8' }}>← Back to library</button>
      </div>
    );
  }

  const scrollToPage = (pageId) => {
    const el = document.getElementById('slot-' + pageId);
    const sc = scrollRef.current;
    if (el && sc) sc.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' });
    setActivePage(pageId);
  };

  const onAddPage = (type) => {
    const pg = blankPage(type, getBrand(proposal.brand).defaults);
    addPage(id, pg);
    setShowPicker(false);
    setActivePage(pg.id);
    setTimeout(() => scrollToPage(pg.id), 60);
  };

  const onImport = async (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const obj = await readJSONFile(f);
      const newId = importProposal(obj);
      navigate(`/edit/${newId}`);
    } catch (err) {
      alert(err.message || 'Could not import that file.');
    }
  };

  const onExportPDF = async () => {
    setExporting(true);
    try {
      await downloadPDF(proposal);
    } catch (err) {
      alert(err.message || 'PDF export failed. Is the server running (npm run dev)?');
    } finally {
      setExporting(false);
    }
  };

  const slotW = PAGE_W * scale;
  const slotH = PAGE_H * scale;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <TopBar
        proposal={proposal}
        onRename={(name) => renameProposal(id, name)}
        onBack={() => navigate('/')}
        onImport={onImport}
        onExportJSON={() => downloadJSON(proposal)}
        onExportPDF={onExportPDF}
        exporting={exporting}
        brandId={proposal.brand}
        onBrandChange={(b) => setBrand(id, b)}
      />
      <div className="workspace" style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        <Sidebar proposal={proposal} activePage={activePage} onSelect={scrollToPage} onAdd={() => setShowPicker(true)} />
        <div ref={scrollRef} className="scroll" style={{ flex: 1, overflowY: 'auto', background: '#0c0d16' }}>
          <BrandProvider brand={getBrand(proposal.brand)}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, padding: '40px 0 120px' }}>
              {proposal.pages.map((pg) => (
                <div
                  key={pg.id}
                  id={'slot-' + pg.id}
                  style={{ width: slotW, height: slotH, position: 'relative', flexShrink: 0, boxShadow: '0 8px 40px rgba(0,0,0,.45)', borderRadius: 4 * scale }}
                >
                  <div style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
                    <PageRenderer
                      page={pg}
                      editable
                      onChange={(patch) => updatePage(id, pg.id, patch)}
                      onFocusField={() => setActivePage(pg.id)}
                    />
                  </div>
                  <PageTools
                    onUp={() => movePage(id, pg.id, -1)}
                    onDown={() => movePage(id, pg.id, 1)}
                    onDuplicate={() => duplicatePage(id, pg.id)}
                    onDelete={() => { if (confirm('Delete this page?')) deletePage(id, pg.id); }}
                    canDelete={proposal.pages.length > 1}
                  />
                </div>
              ))}
            </div>
          </BrandProvider>
        </div>
      </div>
      {showPicker && <PagePicker onPick={onAddPage} onClose={() => setShowPicker(false)} />}
    </div>
  );
}
