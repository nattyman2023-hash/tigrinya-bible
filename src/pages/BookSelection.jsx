import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import { BIBLE_BOOKS } from '../data/bibleData';

export default function BookSelection() {
  const navigate = useNavigate();
  const [testament, setTestament] = useState('OT');
  const [selectedBook, setSelectedBook] = useState(BIBLE_BOOKS[18]); // Psalms default
  const [search, setSearch] = useState('');

  const filteredBooks = BIBLE_BOOKS.filter(b =>
    b.testament === testament &&
    (search === '' || b.name.includes(search) || b.english.toLowerCase().includes(search.toLowerCase()))
  );

  const featuredBook = filteredBooks[0];

  const goToReader = (bookId, chapter = 1) => {
    navigate(`/scripture?book=${bookId}&chapter=${chapter}`);
  };

  return (
    <PageLayout>
      <div className="px-6 md:px-10 py-10 max-w-7xl mx-auto w-full shrink-0">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4 block">Selection</span>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-on-background leading-none mb-4">መጽሐፍ ቅዱስ</h2>
            <p className="text-base text-on-surface-variant leading-relaxed opacity-80">
              Navigate the living word. Choose a book to begin your spiritual study.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl">
              <button
                onClick={() => setTestament('OT')}
                className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${testament === 'OT' ? 'bg-surface-container-lowest shadow-sm text-on-surface' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                ብሉይ ኪዳን
              </button>
              <button
                onClick={() => setTestament('NT')}
                className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all ${testament === 'NT' ? 'bg-surface-container-lowest shadow-sm text-on-surface' : 'text-on-surface-variant hover:bg-surface-container-high'}`}
              >
                ሓድሽ ኪዳን
              </button>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search books..."
                className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest rounded-xl text-sm border-none focus:ring-1 focus:ring-primary/30"
              />
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {/* Featured Book */}
          {featuredBook && (
            <div
              onClick={() => goToReader(featuredBook.id)}
              className="lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-3xl min-h-[360px] bg-primary-container group cursor-pointer"
            >
              <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-105">
                <img
                  className="w-full h-full object-cover opacity-30 mix-blend-overlay"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXJchmubpjo2jVUWKkuIBi7ykIa9XyZuDLnf8FIZy3fSaV3hXkUvhXm20LyScyDtbwIQsOraZvv1oCQN8CVSP1IlkCRKMedQRBKTcuaHoRj2CLJpkSZAySmhRQuNcKn9_Y00B0IkOv6ERAFLIzy2sxnvlCUPWXA-4Pj1IwbuLJD6SxrnF-d0oyjXmHfMg-5Pe9oZ5t0iPlZc_CIwAIx89sMhB3qMTaMNAGHiM23kXnadUf36iyuLbL1MpFsCBu4fO38WWVBW5mOLcJ"
                  alt="Ancient manuscript"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
              <div className="relative z-20 h-full p-8 flex flex-col justify-end">
                <span className="text-primary-fixed text-xs font-bold uppercase tracking-widest mb-2">
                  {testament === 'OT' ? 'Old Testament' : 'New Testament'}
                </span>
                <h3 className="text-white text-3xl font-bold mb-2">{featuredBook.name}</h3>
                <p className="text-primary-fixed/80 text-sm mb-5">{featuredBook.english} · {featuredBook.chapters} chapters</p>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white border border-white/30">
                    {featuredBook.chapters} Chapters
                  </span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white border border-white/30 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs" style={{fontSize:'14px'}}>play_arrow</span> Start Reading
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Book Cards */}
          {filteredBooks.slice(1, 5).map(b => (
            <div
              key={b.id}
              onClick={() => goToReader(b.id)}
              className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container-high transition-all cursor-pointer border border-transparent hover:border-outline-variant/20 flex flex-col group"
            >
              <span className="text-xs font-bold text-primary mb-2 block">Book {String(b.id).padStart(2, '0')}</span>
              <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">{b.name}</h3>
              <p className="text-on-surface-variant text-sm mb-4">{b.english}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-secondary font-medium">{b.chapters} Ch.</span>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">chevron_right</span>
              </div>
            </div>
          ))}
        </div>

        {/* Chapter Picker */}
        <section className="bg-surface-container-lowest rounded-[2.5rem] p-8 md:p-14 mb-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-3">
                <span className="material-symbols-outlined text-sm">auto_stories</span>
                Selected Book
              </div>
              <h2 className="text-3xl font-bold tracking-tight">
                {selectedBook.name}
                <span className="text-on-surface-variant/40 font-normal ml-3 text-2xl">{selectedBook.english}</span>
              </h2>
            </div>
            <div className="relative">
              <select
                value={selectedBook.id}
                onChange={e => setSelectedBook(BIBLE_BOOKS.find(b => b.id === parseInt(e.target.value)))}
                className="appearance-none bg-surface-container-low border-none rounded-xl text-sm font-semibold pl-4 pr-10 py-3 focus:ring-1 focus:ring-primary"
              >
                {BIBLE_BOOKS.filter(b => b.testament === testament).map(b => (
                  <option key={b.id} value={b.id}>{b.name} ({b.english})</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-12 lg:grid-cols-15 gap-2">
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map(c => (
              <button
                key={c}
                onClick={() => goToReader(selectedBook.id, c)}
                className="aspect-square flex items-center justify-center rounded-xl text-sm font-semibold transition-all hover:bg-primary hover:text-white hover:scale-105 bg-surface-container-high text-on-surface"
              >
                {c}
              </button>
            ))}
          </div>
        </section>

        {/* Full Books List */}
        <div>
          <h3 className="text-xl font-bold mb-6">All Books</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredBooks.map(b => (
              <button
                key={b.id}
                onClick={() => goToReader(b.id)}
                className="flex items-center justify-between p-5 bg-surface hover:bg-surface-container-low rounded-xl transition-all border-b border-transparent hover:border-surface-container text-left group w-full"
              >
                <div className="flex items-center gap-5">
                  <span className="text-sm font-bold text-on-surface-variant/30 font-mono tracking-tighter w-6">
                    {String(b.id).padStart(2, '0')}
                  </span>
                  <div>
                    <h4 className="font-bold text-base group-hover:text-primary transition-colors">{b.name}</h4>
                    <p className="text-xs uppercase tracking-widest text-secondary">{b.english}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant group-hover:text-primary transition-colors">
                  {b.chapters} Ch.
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
