import PageLayout from '../components/layout/PageLayout';

export default function BibleSearch() {
  return (
    <PageLayout>
      <div className="flex-1 overflow-y-auto px-8 py-12 max-w-6xl mx-auto w-full shrink-0">
        <section className="mb-16">
          <h2 className="text-4xl font-extrabold tracking-tight mb-8 text-on-surface">Search the Sanctuary</h2>
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input className="w-full pl-16 pr-6 py-6 bg-surface-container-lowest border-none rounded-xl text-xl font-light placeholder-outline shadow-[0_12px_40px_rgba(26,28,28,0.04)] focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Enter keyword, phrase, or verse (e.g. 'ሰላም' or 'John 3:16')" type="text"/>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1 p-6 bg-surface-container-low rounded-xl flex flex-col justify-between hover:bg-surface-container transition-colors cursor-pointer">
              <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4">Testament</span>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input defaultChecked className="rounded-lg text-primary focus:ring-primary border-outline-variant" type="checkbox"/>
                  <span className="text-sm font-medium">Old Testament</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input defaultChecked className="rounded-lg text-primary focus:ring-primary border-outline-variant" type="checkbox"/>
                  <span className="text-sm font-medium">New Testament</span>
                </label>
              </div>
            </div>

            <div className="md:col-span-2 p-6 bg-surface-container-low rounded-xl flex flex-col justify-between">
              <span className="text-xs uppercase tracking-widest font-bold text-secondary mb-4">Book Category</span>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-primary border border-primary/10">Pentateuch</span>
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-on-surface-variant">History</span>
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-on-surface-variant">Poetry</span>
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-on-surface-variant">Prophets</span>
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-on-surface-variant">Gospels</span>
                <span className="px-3 py-1 bg-surface-container-lowest rounded-full text-xs font-semibold text-on-surface-variant">Epistles</span>
              </div>
            </div>

            <div className="md:col-span-1 p-6 bg-primary text-white rounded-xl flex flex-col justify-between hover:opacity-90 transition-opacity cursor-pointer">
              <span className="material-symbols-outlined text-white/50">tune</span>
              <span className="text-sm font-bold uppercase tracking-wider">Advanced Filters</span>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-secondary">Showing 24 Results for "ሰላም"</h3>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 text-xs font-bold text-primary">
                <span>RELEVANCE</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <article className="group p-8 bg-surface-container-low rounded-xl hover:bg-surface-container transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-primary group-hover:underline cursor-pointer tracking-tight">ወንጌል ዮሃንስ 14:27</h4>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest mt-1">John 14:27 • Tigrinya Bible</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">bookmark</span>
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">share</span>
                  </button>
                </div>
              </div>
              <p className="reading-area text-on-surface leading-relaxed text-lg">
                "ሰላም እሓድገልኩም አሎኹ፡ ሰላመይውን እህበኩም አሎኹ። እቲ ዓለም ዝህቦ ዘይኰነስ፡ ኣነ ዝህበኩም ዘሎኹ። ልብኹም ኣይሸበርን ኣይፍራህን።"
              </p>
            </article>

            <article className="p-8 bg-surface-container-low rounded-xl hover:bg-surface-container transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-primary tracking-tight">መዝሙር ዳዊት 34:14</h4>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest mt-1">Psalm 34:14 • Tigrinya Bible</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">bookmark</span>
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">share</span>
                  </button>
                </div>
              </div>
              <p className="reading-area text-on-surface leading-relaxed text-lg">
                  "ካብ ክፉእ ርሓቕ፡ ሰናይ ድማ ግበር፡ ንሰላም ድለያ፡ ተኸተላውን።"
              </p>
            </article>

            <article className="relative min-h-[300px] rounded-xl overflow-hidden flex items-end p-8 text-white group">
              <img alt="Sacred Background" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtwnYQ1uI1xes8DiV11bJYwHv8a8PRfwiAfpDeJfv7qsoamynSYVUdXlN1BldLDroLMKmV3gxqCgLpGlEv8j4B8a6uDPy5UWv53GQ2FQrD7O6oBCBtzfz3X7Woyw1aPz-p7WKL98oNfBIQZPrTKWJd2EYoJvCaNlLeQ4fx0h7ejM1IlTDjt2jbaJVdxUyYjb4ov3Tf4fpjkNUOCaTPSp8_OG5VSm5tZJA2BcF1hG8D_JWdhxiX2C57cQeKSSxkwAfW0Cu3mq0JMBGz"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="relative z-10">
                <span className="bg-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-4 inline-block">Deep Study</span>
                <h4 className="text-3xl font-extrabold tracking-tighter mb-2">Finding True Peace in Scripture</h4>
                <p className="text-white/80 text-sm max-w-md mb-6 leading-relaxed">Discover a curated reading plan exploring the theme of 'ሰላም' (Peace) throughout the Ethiopian Orthodox Tewahedo tradition.</p>
                <button className="px-6 py-2 bg-white text-on-background rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">Explore Plan</button>
              </div>
            </article>
            
            <article className="p-8 bg-surface-container-low rounded-xl hover:bg-surface-container transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col">
                  <h4 className="text-lg font-bold text-primary tracking-tight">ሮሜ 5:1</h4>
                  <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest mt-1">Romans 5:1 • Tigrinya Bible</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">bookmark</span>
                  </button>
                  <button className="p-2 rounded-full hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-outline">share</span>
                  </button>
                </div>
              </div>
              <p className="reading-area text-on-surface leading-relaxed text-lg">
                  "እምብኣርከስ ብእምነት ካብ ጸደቕና፡ ብጐይታና የሱስ ክርስቶስ ምስ ኣምላኽ ሰላም ይሃልወና።"
              </p>
            </article>
          </div>

          <div className="mt-16 flex justify-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors font-bold">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors font-bold">3</button>
            <span className="w-10 h-10 flex items-center justify-center text-on-surface-variant">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-colors font-bold">8</button>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
