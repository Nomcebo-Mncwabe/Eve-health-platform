import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, BookOpen, Filter, Sparkles, ArrowRight, BookMarked, Layers } from 'lucide-react';
import { VerificationBadge } from '../components/VerificationBadge';
import { getArticles } from '../services/api';
import { Article, LifeStageCategory } from '../types';

export const KnowledgeLibraryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedCategoryFromQuery = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategoryFromQuery);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const categories: { title: LifeStageCategory | 'All'; count: string; desc: string }[] = [
    { title: 'All', count: '100+ Articles', desc: 'Browse all academically verified reproductive health resources.' },
    { title: 'Puberty', count: '12 Resources', desc: 'Neuroendocrine triggers, Tanner stages & bodily maturation.' },
    { title: 'Menstruation', count: '18 Resources', desc: 'Cyclical hormones, vital signs & symptom management.' },
    { title: 'Contraception', count: '15 Resources', desc: 'LARCs, hormonal mechanics, barrier methods & efficacy.' },
    { title: 'Childbirth & Postpartum', count: '14 Resources', desc: 'Fourth trimester recovery, uterine involution & mental health.' },
    { title: 'Menopause', count: '11 Resources', desc: 'Perimenopause, vasomotor symptoms, bone density & HRT.' },
    { title: 'Reproductive Health', count: '16 Resources', desc: 'Gender-inclusive care, PCOS, endometriosis & clinical research.' },
  ];

  useEffect(() => {
    setActiveCategory(selectedCategoryFromQuery);
  }, [selectedCategoryFromQuery]);

  useEffect(() => {
    setLoading(true);
    getArticles(activeCategory === 'All' ? undefined : activeCategory, searchQuery)
      .then(res => {
        setArticles(res);
        setLoading(false);
      });
  }, [activeCategory, searchQuery]);

  const handleCategorySelect = (catName: string) => {
    setActiveCategory(catName);
    if (catName === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: catName });
    }
  };

  const featuredArticles = articles.filter(a => a.featured);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* HEADER BANNER */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5 text-[#C57B26]" />
          <span>Verified Knowledge Repository</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238]">
          Reproductive Health Library
        </h1>
        <p className="text-sm sm:text-base text-[#2C1820]/80 leading-relaxed font-sans">
          All articles are authored by EVE student research volunteers and academically verified by health education researchers before publication.
        </p>
      </div>

      {/* SEARCH & CATEGORY FILTER BAR */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles by title, keyword (e.g., progesterone, IUD, cramps, perimenopause)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-[#3B1238]/15 focus:outline-none focus:ring-2 focus:ring-[#3B1238] text-sm text-[#2C1820] shadow-2xs"
            />
          </div>

        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.title;
            return (
              <button
                key={cat.title}
                onClick={() => handleCategorySelect(cat.title)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-[#3B1238] text-white border-[#3B1238] shadow-xs'
                    : 'bg-white text-[#2C1820] border-gray-200 hover:border-[#3B1238]/40 hover:bg-[#FAF7F2]'
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* CATEGORY OVERVIEW CARDS (When viewing 'All') */}
      {activeCategory === 'All' && !searchQuery && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-bold text-[#3B1238]">
            Browse by Life Stage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.filter(c => c.title !== 'All').map((cat) => (
              <div
                key={cat.title}
                onClick={() => handleCategorySelect(cat.title)}
                className="bg-white p-6 rounded-2xl border border-[#3B1238]/10 hover:border-[#3B1238]/30 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#B86B7D] font-semibold bg-[#3B1238]/5 px-2.5 py-0.5 rounded-full">
                      {cat.count}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#3B1238] group-hover:text-[#C57B26] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#2C1820]/75 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#3B1238]">
                  <span>Explore Articles</span>
                  <ArrowRight className="w-4 h-4 text-[#C57B26] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FEATURED ARTICLES (If any) */}
      {featuredArticles.length > 0 && !searchQuery && (
        <section className="space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#C57B26]" />
            <h2 className="font-serif text-2xl font-bold text-[#3B1238]">
              Featured Research
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => navigate(`/article/${art.id}`)}
                className="bg-gradient-to-br from-white via-white to-[#FAF7F2] p-6 sm:p-8 rounded-3xl border border-[#3B1238]/15 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
                      {art.category}
                    </span>
                    <VerificationBadge status={art.verificationStatus} size="sm" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1238] hover:text-[#C57B26] leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2C1820]/80 leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600 font-mono">
                  <span>Author: {art.author}</span>
                  <span>{art.readingTimeMinutes} min read</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ALL ARTICLES LIST */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 className="font-serif text-2xl font-bold text-[#3B1238]">
            {activeCategory === 'All' ? 'All Articles' : `${activeCategory} Articles`}
          </h2>
          <span className="font-mono text-xs text-gray-500 font-semibold">
            {articles.length} {articles.length === 1 ? 'Article' : 'Articles'} Found
          </span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading articles...</div>
        ) : articles.length === 0 ? (
          <div className="py-12 text-center bg-white rounded-2xl border border-gray-200 p-8 space-y-3">
            <BookMarked className="w-10 h-10 text-gray-400 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#3B1238]">No Articles Found</h3>
            <p className="text-xs text-gray-600 max-w-md mx-auto">
              No matching articles for your search query or selected category. Try selecting another filter or clearing search.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="px-4 py-2 rounded-xl bg-[#3B1238] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art) => (
              <div
                key={art.id}
                onClick={() => navigate(`/article/${art.id}`)}
                className="bg-white rounded-2xl p-6 border border-[#3B1238]/10 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#3B1238] bg-[#3B1238]/10 px-2.5 py-0.5 rounded-full">
                      {art.category}
                    </span>
                    <VerificationBadge status={art.verificationStatus} size="sm" />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#3B1238] hover:text-[#C57B26] leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs text-[#2C1820]/75 line-clamp-3 leading-relaxed">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                    <span>{art.author}</span>
                    <span>{art.readingTimeMinutes} min read</span>
                  </div>
                  <div className="text-[11px] text-[#C57B26] font-semibold">
                    {art.sources.length} Verified {art.sources.length === 1 ? 'Source' : 'Sources'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
