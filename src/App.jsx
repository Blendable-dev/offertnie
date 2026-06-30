import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LibraryView from './views/LibraryView.jsx';
import EditorView from './views/EditorView.jsx';
import PrintView from './views/PrintView.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LibraryView />} />
        <Route path="/edit/:id" element={<EditorView />} />
        <Route path="/print/:id" element={<PrintView />} />
        <Route path="/print" element={<PrintView />} />
      </Routes>
    </BrowserRouter>
  );
}
