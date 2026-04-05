import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import { BIBLE_BOOKS, fetchChapter } from '../data/bibleData';

// --- Verse Action Popup ---
function VersePopup({ verse, bookName, chapter, onClose, onHighlight, highlights }) {
  const ref = useRef();
  const isHighlighted = highlights.some(h => h.verseNo === verse.no);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const copyText = () => {
    navigator.clipboard.writeText(`${bookName} ${chapter}:${verse.no} — ${verse.article}`);
    onClose();
  };

  const shareText = () => {
    if (navigator.share) {
      navigator.share({ text: `${bookName} ${chapter}:${verse.no} — ${verse.article}` });
    } else {
      copyText();
    }
    onClose();
  };

  return (
    <div
      ref={ref}
      className="fixed z-50 bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/20 p-4 w-72 animate-fade-in"
      style={{ bottom: '5rem', left: '50%', transform: 'translateX(-50%)' }}
    >
      <div className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
        {bookName} {chapter}:{verse.no}
      </div>
      <p className="text-sm text-on-surface leading-relaxed mb-4 line-clamp-3">{verse.article}</p>
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => { onHighlight(verse); onClose(); }}
          className={`flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold transition-colors ${
            isHighlighted ? 'bg-yellow-100 text-yellow-700' : 'bg-surface-container-low hover:bg-surface-container text-on-surface-variant'
          }`}
        >
          <span className="material-symbols-outlined text-lg">{isHighlighted ? 'ink_highlighter' : 'ink_highlighter'}</span>
          {isHighlighted ? 'Remove' : 'Highlight'}
        </button>
        <button
          onClick={copyText}
          className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold bg-surface-container-low hover:bg-surface-container text-on-surface-variant transition-colors"
        >
          <span className="material-symbols-outlined text-lg">content_copy</span>
          Copy
        </button>
        <button
          onClick={shareText}
          className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl text-xs font-semibold bg-surface-container-low hover:bg-surface-container text-on-surface-variant transition-colors"
        >
          <span className="material-symbols-outlined text-lg">share</span>
          Share
        </button>
      </div>
    </div>
  );
}

// --- Right Sidebar ---
function RightSidebar({ book, chapter, verses }) {
  return (
    <aside className="hidden xl:flex flex-col w-80 bg-surface-container-low border-l-0 py-10 px-6 gap-8 shrink-0 overflow-y-auto">
      <div>
        <h3 className="text-xs uppercase tracking-widest font-bold text-primary mb-4">About this Chapter</h3>
        <div className="bg-surface-container-lowest rounded-xl p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-xs text-on-surface-variant uppercase tracking-widest">Book</span>
            <span className="text-xs font-bold">{book?.english}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-on-surface-variant uppercase tracking-widest">Chapter</span>
            <span className="text-xs font-bold">{chapter}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-on-surface-variant uppercase tracking-widest">Verses</span>
            <span className="text-xs font-bold">{verses.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-on-surface-variant uppercase tracking-widest">Testament</span>
            <span className="text-xs font-bold">{book?.testament === 'OT' ? 'Old Testament' : 'New Testament'}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-widest font-bold text-primary mb-4">Quick Navigate</h3>
        <div className="space-y-2">
          {BIBLE_BOOKS.filter(b => b.testament === book?.testament).slice(0, 8).map(b => (
            <a
              key={b.id}
              href={`/scripture?book=${b.id}&chapter=1`}
              className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-surface-container transition-colors group"
            >
              <span className="text-sm font-medium group-hover:text-primary transition-colors">{b.name}</span>
              <span className="material-symbols-outlined text-sm text-outline group-hover:text-primary transition-colors">chevron_right</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <div className="rounded-2xl overflow-hidden relative aspect-square bg-neutral-200">
          <img
            className="object-cover w-full h-full opacity-80 mix-blend-multiply"
            alt="Daily Meditation"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxKlIOn5-c9MA1jK1Rbkg0zD3Fvu8_RM8JAxPhQW7EdeHKH6zEM1lOjQcWQNNy2awdYNxVL79LtAb_Manb5idiyjRlFL2b5m6TPnNlBFwpkxQZecTbinFyFDfA6LjalXKyVzu4zLaSIWYG9dwsbViOC4W899K8fCZv2lwT8pmeVkQ7qKDCQSpecn8PiVxtQlc3iSLWpx2dZG4wrWtJ4cXNtrekLxXstcmTmultcatZUjreBau0GWVRgG-1AzPk2Mz8u6yKf6RiSH2G"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent p-4 flex flex-col justify-end">
            <p className="text-white text-xs font-bold uppercase tracking-widest mb-1">Daily Reading</p>
            <p className="text-white/90 text-sm font-medium">{book?.english} {chapter}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// --- Main Component ---
export default function BibleReader() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [tigrinyaVerses, setTigrinyaVerses] = useState([]);
  const [englishVerses, setEnglishVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEnglish, setShowEnglish] = useState(true);
  const [selectedVerse, setSelectedVerse] = useState(null);
  const [highlights, setHighlights] = useState([]);
  const [showBookNav, setShowBookNav] = useState(false);

  // Derive book/chapter directly from URL — reactive to all navigation
  const bookId = parseInt(searchParams.get('book')) || 1;
  const chapter = parseInt(searchParams.get('chapter')) || 1;
  const book = BIBLE_BOOKS.find(b => b.id === bookId);

  // Fetch verses when book/chapter changes
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      setSelectedVerse(null);
      try {
        const [tig, eng] = await Promise.all([
          fetchChapter(bookId, chapter, 'tigrinya'),
          fetchChapter(bookId, chapter, 'english').catch(() => []),
        ]);
        setTigrinyaVerses(Array.isArray(tig) ? tig : []);
        setEnglishVerses(Array.isArray(eng) ? eng : []);
      } catch (e) {
        setError('Failed to load chapter. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [bookId, chapter]);

  // Update URL when navigation changes — useSearchParams keeps React in sync
  const navigateTo = useCallback((newBook, newChapter) => {
    setSearchParams({ book: newBook, chapter: newChapter });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const prevChapter = () => {
    if (chapter > 1) navigateTo(bookId, chapter - 1);
    else if (bookId > 1) {
      const prevBook = BIBLE_BOOKS.find(b => b.id === bookId - 1);
      navigateTo(bookId - 1, prevBook.chapters);
    }
  };

  const nextChapter = () => {
    if (chapter < book.chapters) navigateTo(bookId, chapter + 1);
    else if (bookId < 66) navigateTo(bookId + 1, 1);
  };

  const handleVerseClick = (verse) => {
    setSelectedVerse(prev => prev?.no === verse.no ? null : verse);
  };

  const toggleHighlight = (verse) => {
    setHighlights(prev =>
      prev.some(h => h.verseNo === verse.no && h.bookId === bookId && h.chapter === chapter)
        ? prev.filter(h => !(h.verseNo === verse.no && h.bookId === bookId && h.chapter === chapter))
        : [...prev, { verseNo: verse.no, bookId, chapter, text: verse.article }]
    );
  };

  const isHighlighted = (verseNo) =>
    highlights.some(h => h.verseNo === verseNo && h.bookId === bookId && h.chapter === chapter);

  const englishMap = {};
  englishVerses.forEach(v => { englishMap[v.no] = v.article; });

  return (
    <PageLayout rightSidebar={<RightSidebar book={book} chapter={chapter} verses={tigrinyaVerses} />}>
      <div className="max-w-4xl mx-auto w-full px-6 md:px-10 py-12 lg:py-20">

        {/* Header */}
        <div className="mb-12 text-center">
          <button
            onClick={() => setShowBookNav(!showBookNav)}
            className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-3 hover:underline flex items-center gap-1 mx-auto"
          >
            {book?.name}
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          <h1 className="text-5xl md:text-6xl font-headline font-extrabold tracking-tighter mb-3">
            ምዕራፍ {chapter}
          </h1>
          <p className="text-on-surface-variant text-sm opacity-60 uppercase tracking-widest">
            {book?.english} · Chapter {chapter}
          </p>
        </div>

        {/* Book Quick-Nav Dropdown */}
        {showBookNav && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4" onClick={() => setShowBookNav(false)}>
            <div className="bg-surface-container-lowest rounded-3xl shadow-2xl p-6 w-full max-w-2xl max-h-[70vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">Choose a Book</h2>
                <button onClick={() => setShowBookNav(false)} className="p-2 rounded-full hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <div className="mb-4">
                <p className="text-xs uppercase tracking-widest font-bold text-primary mb-3">ብሉይ ኪዳን — Old Testament</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {BIBLE_BOOKS.filter(b => b.testament === 'OT').map(b => (
                    <button key={b.id} onClick={() => { navigateTo(b.id, 1); setShowBookNav(false); }}
                      className={`text-left px-3 py-2 rounded-xl text-sm transition-colors ${b.id === bookId ? 'bg-primary text-white font-bold' : 'hover:bg-surface-container-low'}`}>
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest font-bold text-primary mb-3">ሓድሽ ኪዳን — New Testament</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {BIBLE_BOOKS.filter(b => b.testament === 'NT').map(b => (
                    <button key={b.id} onClick={() => { navigateTo(b.id, 1); setShowBookNav(false); }}
                      className={`text-left px-3 py-2 rounded-xl text-sm transition-colors ${b.id === bookId ? 'bg-primary text-white font-bold' : 'hover:bg-surface-container-low'}`}>
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Toolbar */}
        <div className="sticky top-20 z-40 flex justify-center mb-10">
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl px-2 py-2 rounded-full border border-outline-variant/15 flex items-center gap-1 shadow-md">
            <button
              onClick={() => setShowEnglish(p => !p)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 ${showEnglish ? 'bg-primary text-white' : 'hover:bg-surface-container-low'}`}
            >
              <span className="material-symbols-outlined text-sm">translate</span>
              English
            </button>
            <div className="w-px h-6 bg-outline-variant/30 mx-1" />
            <span className="text-xs text-on-surface-variant font-medium px-2">
              {highlights.length > 0 && `${highlights.filter(h => h.bookId === bookId && h.chapter === chapter).length} highlighted`}
            </span>
            <div className="w-px h-6 bg-outline-variant/30 mx-1" />
            <button
              onClick={() => navigate('/books')}
              className="px-4 py-2 rounded-full text-xs font-medium hover:bg-surface-container-low transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">auto_stories</span>
              Books
            </button>
          </div>
        </div>

        {/* Chapter Selector */}
        {book && book.chapters > 1 && (
          <div className="mb-10 flex gap-2 flex-wrap justify-center">
            {Array.from({ length: Math.min(book.chapters, 30) }, (_, i) => i + 1).map(c => (
              <button key={c} onClick={() => navigateTo(bookId, c)}
                className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all hover:scale-105 ${c === chapter ? 'bg-primary text-white shadow-md' : 'bg-surface-container-low hover:bg-surface-container'}`}>
                {c}
              </button>
            ))}
            {book.chapters > 30 && (
              <select
                value={chapter}
                onChange={e => navigateTo(bookId, parseInt(e.target.value))}
                className="h-9 px-2 rounded-lg text-sm bg-surface-container-low border-none focus:ring-1 focus:ring-primary"
              >
                {Array.from({ length: book.chapters }, (_, i) => i + 1).filter(c => c > 30).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            )}
          </div>
        )}

        {/* Content */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <p className="text-sm text-on-surface-variant">Loading chapter...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-4xl text-error mb-4 block">wifi_off</span>
            <p className="text-on-surface-variant">{error}</p>
            <button onClick={() => navigateTo(bookId, chapter)} className="mt-6 px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:opacity-90">
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="reading-area text-lg md:text-xl text-on-surface/90 max-w-3xl mx-auto space-y-3">
            {tigrinyaVerses.map((verse) => (
              <div
                key={verse.no}
                id={`verse-${verse.no}`}
                onClick={() => handleVerseClick(verse)}
                className={`relative cursor-pointer rounded-xl p-3 -mx-3 transition-all duration-150 group select-none
                  ${selectedVerse?.no === verse.no
                    ? 'bg-primary/10 ring-1 ring-primary/30'
                    : isHighlighted(verse.no)
                    ? 'bg-yellow-50 ring-1 ring-yellow-200'
                    : 'hover:bg-surface-container-low/70'
                  }`}
              >
                <span className="verse-number font-extrabold text-primary mr-2 select-none">{verse.no}</span>
                {verse.article}
                {showEnglish && englishMap[verse.no] && (
                  <span className="block mt-2 text-on-surface-variant text-base opacity-70 italic font-light leading-relaxed">
                    {englishMap[verse.no]}
                  </span>
                )}
                {/* Verse indicator on hover */}
                <span className={`absolute right-3 top-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity font-bold`}>
                  {verse.no}
                </span>
              </div>
            ))}

            {/* Chapter Navigation */}
            <div className="py-12 mt-8 border-t border-surface-container flex items-center justify-between">
              <button
                onClick={prevChapter}
                disabled={bookId === 1 && chapter === 1}
                className="flex items-center gap-3 text-sm font-semibold hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined">arrow_back</span>
                <span className="hidden sm:block">
                  {chapter > 1 ? `${book?.english?.toUpperCase()} ${chapter - 1}` :
                    BIBLE_BOOKS.find(b => b.id === bookId - 1)?.english?.toUpperCase()}
                </span>
              </button>
              <span className="text-xs uppercase tracking-widest text-on-surface-variant opacity-50">
                {book?.english} {chapter} / {book?.chapters}
              </span>
              <button
                onClick={nextChapter}
                disabled={bookId === 66 && chapter === book?.chapters}
                className="flex items-center gap-3 text-sm font-semibold hover:text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <span className="hidden sm:block">
                  {chapter < book?.chapters ? `${book?.english?.toUpperCase()} ${chapter + 1}` :
                    BIBLE_BOOKS.find(b => b.id === bookId + 1)?.english?.toUpperCase()}
                </span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Floating Verse Action Popup */}
      {selectedVerse && (
        <VersePopup
          verse={selectedVerse}
          bookName={book?.name}
          chapter={chapter}
          onClose={() => setSelectedVerse(null)}
          onHighlight={toggleHighlight}
          highlights={highlights.filter(h => h.bookId === bookId && h.chapter === chapter)}
        />
      )}
    </PageLayout>
  );
}
