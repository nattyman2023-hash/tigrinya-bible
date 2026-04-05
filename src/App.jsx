import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import BibleReader from './pages/BibleReader';
import BibleSearch from './pages/BibleSearch';
import BookSelection from './pages/BookSelection';
import NotesHighlights from './pages/NotesHighlights';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Default route redirects to scripture */}
        <Route index element={<Navigate to="/scripture" replace />} />
        <Route path="scripture" element={<BibleReader />} />
        <Route path="books" element={<BookSelection />} />
        <Route path="search" element={<BibleSearch />} />
        <Route path="notes" element={<NotesHighlights />} />
      </Route>
    </Routes>
  );
}

export default App;
