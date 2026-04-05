import PageLayout from '../components/layout/PageLayout';

export default function NotesHighlights() {
  return (
    <PageLayout>
      <div className="px-8 py-12 max-w-6xl mx-auto w-full shrink-0">
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-on-background mb-2">Reflections & Study</h2>
          <p className="text-on-surface-variant max-w-2xl leading-relaxed">A sanctuary for your personal insights and highlighted truths. Organized by chronological journey and scriptural source.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="md:col-span-1 bg-surface-container-low rounded-xl p-6 flex flex-col justify-between h-40">
            <span className="material-symbols-outlined text-primary text-3xl">stylus</span>
            <div>
              <div className="text-2xl font-bold">128</div>
              <div className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Total Notes</div>
            </div>
          </div>
          <div className="md:col-span-1 bg-primary text-white rounded-xl p-6 flex flex-col justify-between h-40">
            <span className="material-symbols-outlined text-white text-3xl">auto_awesome</span>
            <div>
              <div className="text-2xl font-bold">42</div>
              <div className="text-xs uppercase tracking-widest text-white/80 font-semibold">Highlights</div>
            </div>
          </div>
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-6 relative overflow-hidden h-40">
            <div className="relative z-10">
              <div className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold mb-2">Most Studied</div>
              <div className="text-xl font-bold text-on-background">Gospel of John</div>
              <p className="text-sm text-on-surface-variant mt-1">15 notes in the last 30 days</p>
            </div>
            <div className="absolute right-[-10%] bottom-[-20%] opacity-5">
              <span className="material-symbols-outlined text-9xl">import_contacts</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            <button className="px-6 py-2 rounded-full bg-primary text-white text-xs font-semibold whitespace-nowrap">All Insights</button>
            <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-xs font-semibold whitespace-nowrap hover:bg-surface-container-highest transition-colors">Highlights Only</button>
            <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-xs font-semibold whitespace-nowrap hover:bg-surface-container-highest transition-colors">Notes Only</button>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:flex-none">
              <select className="appearance-none bg-surface-container-low border-none rounded-lg text-xs font-semibold pr-10 pl-4 py-2 w-full focus:ring-0">
                <option>Sort by Date</option>
                <option>Sort by Book</option>
              </select>
              <span className="material-symbols-outlined absolute right-2 top-1.5 text-lg pointer-events-none">unfold_more</span>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <section>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Today</h3>
              <div className="h-[1px] flex-1 bg-surface-container-low"></div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-surface-container-lowest rounded-xl p-8 hover:bg-surface-container-low transition-colors duration-300 shadow-sm border border-outline-variant/10">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>edit_note</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold">Psalms 23:1</div>
                      <div className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60">Note • 10:42 AM</div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-surface-container-high rounded-lg transition-colors">
                    <span className="material-symbols-outlined text-lg">more_horiz</span>
                  </button>
                </div>
                <div className="pl-13 md:pl-12">
                  <p className="text-lg leading-relaxed text-on-surface italic font-medium mb-4">"The Lord is my shepherd; I shall not want."</p>
                  <div className="bg-surface-container-low p-4 rounded-lg border-l-4 border-primary">
                    <p className="text-sm text-on-surface leading-loose">A profound reminder of total sufficiency. In Tigrinya, the word for shepherd implies a deep, protective intimacy. It’s not just guidance, it’s comprehensive care.</p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <span className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Comfort</span>
                    <span className="px-3 py-1 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Sufficiency</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">Yesterday</h3>
              <div className="h-[1px] flex-1 bg-surface-container-low"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest rounded-xl p-8 border-l-4 border-primary-container shadow-sm border-t border-r border-b border-outline-variant/10">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: "'FILL' 1"}}>ink_highlighter</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold">Romans 8:38-39</div>
                      <div className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60">Highlight • 8:15 PM</div>
                    </div>
                  </div>
                </div>
                <p className="text-xl leading-[1.8] font-headline text-on-surface bg-primary/10 px-1">
                    "For I am convinced that neither death nor life, neither angels nor demons... will be able to separate us from the love of God."
                </p>
                <div className="mt-6 flex justify-between items-center">
                  <div className="flex gap-4">
                    <button className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">share</span> Share
                    </button>
                    <button className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">edit</span> Add Note
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-8 relative group shadow-sm border border-outline-variant/10">
                <div className="mb-4">
                  <div className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60 mb-1">Hebrews 11:1 • 11:20 AM</div>
                  <h4 className="text-lg font-bold">Foundations of Faith</h4>
                </div>
                <div className="h-24 overflow-hidden relative mb-4">
                  <p className="text-sm text-on-surface leading-loose">The assurance of things hoped for. How does "assurance" translate into daily action? Is it a feeling or a firm stance? If faith is the evidence, then it must be visible in my schedule...</p>
                  <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-surface-container-lowest to-transparent"></div>
                </div>
                <button className="text-[10px] font-bold text-primary uppercase tracking-widest group-hover:underline">Read full reflection</button>
              </div>
            </div>
          </section>

          <section>
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-on-surface-variant">October 12, 2023</h3>
              <div className="h-[1px] flex-1 bg-surface-container-low"></div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="relative bg-surface-container-low rounded-2xl p-0 overflow-hidden flex flex-col md:flex-row h-auto md:h-72">
                <div className="w-full md:w-1/3 h-48 md:h-full overflow-hidden">
                  <img alt="Ancient manuscript" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR69fkvse6MpCnqZgr9_L-LedQKLU1P1CeWl5Jq-ktZ7i2l3Dk7xWuOQJIYDIfrjBA7lqda_faqLPOje9GmS3qr9hLF6rIiRPIQxBg1IBXic5TlKIoFxVqJgJq2JbN7LnIhBuFD6F_-3f0rIFGI_Jn9l2Rht0TxEfkQn2K6gbD19dfnqpq6KY86zTBepx4EwmqNQeMaSVC29VaIq9pdSe-k12Wz4jM-rLSlKuAI0bmd4QuyUChxz40UboUeZ9YiOYpPu2Kz9BKJSxn"/>
                </div>
                <div className="w-full md:w-2/3 p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-primary text-sm">book_5</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">John 1:1 Study Series</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">The Word as Logos</h3>
                  <p className="text-sm text-on-surface-variant leading-loose mb-6">Comparative study between the original Greek 'Logos' and the Tigrinya 'ቃል።'. The weight of the creative word being active rather than passive.</p>
                  <div className="flex items-center gap-4">
                    <button className="bg-primary text-white px-6 py-2.5 rounded-lg text-xs font-semibold hover:opacity-90 transition-all">View 5 Linked Highlights</button>
                    <span className="text-xs text-on-surface-variant opacity-40 font-medium">1.2k words written</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  );
}
