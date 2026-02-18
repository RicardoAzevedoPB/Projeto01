
import React, { useState, useEffect } from 'react';
import { AppTab, Verse, SearchResult } from './types';
import { searchBible } from './services/geminiService';
import VerseCard from './components/VerseCard';

const CATEGORIES = ["Psalms", "Proverbs", "Gospels", "Epistles"];

const TRENDING_VERSES: Verse[] = [
  { reference: "Psalm 23:1", text: "The Lord is my shepherd; I shall not want." },
  { reference: "Philippians 4:13", text: "I can do all things through Christ who strengthens me." },
  { reference: "John 3:16", text: "For God so loved the world that He gave His only begotten Son..." }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.SEARCH);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Psalms");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    setSearchResult(null);
    const result = await searchBible(searchQuery);
    setSearchResult(result);
    setIsLoading(false);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark">
      {/* Top Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="text-primary flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <span className="material-symbols-outlined">menu</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight">Bible Online</h2>
        </div>
        <div className="flex items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="px-4 py-2">
        <div className="relative flex flex-col justify-end overflow-hidden rounded-xl min-h-[240px] bg-primary/20">
          <img 
            className="absolute inset-0 h-full w-full object-cover" 
            alt="Majestic mountain peaks" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlMW3DXJHGu8dUzhSUyRnEfDl92C5i_0pEFPs9GlDqMk_n_MgB164yyfR4nItoxT7b1UgcOiX-bhRsF-UoGIObGgts0BBJ3xU01cDMKEUoDKK8TPbbPxakYAqhThHrYuDH19SfxXAm6EvV4HMOq45STS40KnehdHmw86RvwANA0eqV8hRFlOmMMGGAn6gSHSXfXE2Of2GsQa25P84iG3jfwplU43XdWxP7zK8e6NJmGch9h5Tqn-RZDt2cQdb5hkqjmggO-FM9tGhW"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <div className="relative p-6">
            <p className="text-white/80 text-xs font-bold mb-1 uppercase tracking-widest">Verse of the day</p>
            <h1 className="text-white text-3xl font-bold leading-tight">Seek and you shall find</h1>
            <p className="text-white/90 mt-2 italic text-sm">Matthew 7:7</p>
          </div>
        </div>
      </div>

      {/* Search Input Container */}
      <div className="px-4 py-4 sticky top-[64px] z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
        <form onSubmit={handleSearch} className="flex flex-col w-full group">
          <div className="flex w-full items-stretch rounded-xl h-14 bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 transition-all focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary">
            <div className="text-slate-400 group-focus-within:text-primary flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white px-3 text-base font-normal placeholder:text-slate-400" 
              placeholder="Search on bibliaonline.com.br..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="flex items-center pr-2">
              <button 
                type="button"
                className="size-10 flex items-center justify-center rounded-lg text-slate-400 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">mic</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Quick Categories */}
      <div className="flex gap-3 overflow-x-auto px-4 py-2 no-scrollbar">
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
              selectedCategory === cat 
                ? 'bg-primary text-white shadow-md' 
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Dynamic Content: Search Results or Trending */}
      <div className="px-4 pt-6 pb-2">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium">Searching the scriptures...</p>
          </div>
        ) : searchResult ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight">Results</h2>
              <button 
                onClick={() => setSearchResult(null)}
                className="text-primary text-sm font-semibold hover:underline"
              >
                Clear
              </button>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm leading-relaxed whitespace-pre-wrap">
              {searchResult.answer}
              {searchResult.sources.length > 0 && (
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Sources</p>
                  <div className="flex flex-wrap gap-2">
                    {searchResult.sources.map((source, i) => (
                      <a 
                        key={i} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-primary bg-primary/5 px-3 py-1.5 rounded-full hover:bg-primary/10 transition-colors inline-block max-w-full truncate"
                      >
                        {source.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold tracking-tight">Trending Today</h2>
              <button className="text-primary text-sm font-semibold hover:underline">View all</button>
            </div>
            <div className="space-y-4">
              {TRENDING_VERSES.map((verse, idx) => (
                <VerseCard key={idx} reference={verse.reference} text={verse.text} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-6 pb-6 pt-3 z-50">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <NavItem 
            id={AppTab.HOME} 
            icon="home" 
            label="Home" 
            isActive={activeTab === AppTab.HOME} 
            onClick={setActiveTab} 
          />
          <NavItem 
            id={AppTab.SEARCH} 
            icon="search" 
            label="Search" 
            isActive={activeTab === AppTab.SEARCH} 
            onClick={setActiveTab} 
          />
          <NavItem 
            id={AppTab.LIBRARY} 
            icon="bookmarks" 
            label="Library" 
            isActive={activeTab === AppTab.LIBRARY} 
            onClick={setActiveTab} 
          />
          <NavItem 
            id={AppTab.SETTINGS} 
            icon="settings" 
            label="Settings" 
            isActive={activeTab === AppTab.SETTINGS} 
            onClick={setActiveTab} 
          />
        </div>
      </div>
    </div>
  );
};

interface NavItemProps {
  id: AppTab;
  icon: string;
  label: string;
  isActive: boolean;
  onClick: (tab: AppTab) => void;
}

const NavItem: React.FC<NavItemProps> = ({ id, icon, label, isActive, onClick }) => (
  <button 
    onClick={() => onClick(id)}
    className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
  >
    <span className={`material-symbols-outlined transition-transform ${isActive ? 'scale-110 font-bold' : ''}`}>
      {icon}
    </span>
    <span className={`text-[10px] font-bold uppercase tracking-tighter transition-all ${isActive ? 'opacity-100' : 'opacity-80'}`}>
      {label}
    </span>
  </button>
);

export default App;
