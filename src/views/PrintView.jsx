import { useParams } from 'react-router-dom';
import { PageRenderer } from '../templates/index.jsx';
import { getProposal } from '../state/store.js';
import { getBrand } from '../brands/index.js';
import { BrandProvider } from '../brands/BrandContext.jsx';
import '../styles/print.css';

// Headless render of every page at full 1320x743, no chrome. Puppeteer injects
// window.__PROPOSAL__; for manual preview we fall back to the :id in localStorage.
export default function PrintView() {
  const { id } = useParams();
  const proposal = (typeof window !== 'undefined' && window.__PROPOSAL__) || getProposal(id);

  if (!proposal) {
    return <div style={{ padding: 40, color: '#000', background: '#fff' }}>Proposal not found.</div>;
  }

  return (
    <BrandProvider brand={getBrand(proposal.brand)}>
      <div className="print-root">
        {proposal.pages.map((pg) => (
          <div key={pg.id} className="print-page">
            <PageRenderer page={pg} editable={false} />
          </div>
        ))}
      </div>
    </BrandProvider>
  );
}
