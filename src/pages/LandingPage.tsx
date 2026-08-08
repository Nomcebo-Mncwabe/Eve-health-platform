import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  HelpCircle, 
  MessageCircle, 
  BarChart2, 
  CheckCircle2, 
  Heart, 
  ShieldCheck, 
  Award, 
  Users, 
  Search,
  Lock
} from 'lucide-react';
import { PhaseRingMotif } from '../components/PhaseRingMotif';
import { DailyDigitalFactCard } from '../components/DailyDigitalFactCard';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { VerificationBadge } from '../components/VerificationBadge';
import { getDailyFact, getArticles } from '../services/api';
import { Article, DailyFact } from '../types';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [dailyFact, setDailyFact] = useState<DailyFact | null>(null);
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([]);
  const [activeStage, setActiveStage] = useState<string>('Menstruation');

  useEffect(() => {
    getDailyFact().then(setDailyFact);
    getArticles().then(arts => setFeaturedArticles(arts.slice(0, 3)));
  }, []);

  const categories = [
    { title: 'Puberty', desc: 'Endocrine triggers, Tanner stages & body changes.', count: '12 Resources', path: '/learn?category=Puberty', color: 'from-amber-500/10 to-amber-600/5' },
    { title: 'Menstruation', desc: 'Hormonal cycles, vital signs & symptom tracking.', count: '18 Resources', path: '/learn?category=Menstruation', color: 'from-rose-500/10 to-rose-600/5' },
    { title: 'Contraception', desc: 'LARCs, barrier methods, mechanics & efficacy.', count: '15 Resources', path: '/learn?category=Contraception', color: 'from-purple-500/10 to-purple-600/5' },
    { title: 'Childbirth & Postpartum', desc: 'Involution, fourth trimester & mood health.', count: '14 Resources', path: '/learn?category=Childbirth%20%26%20Postpartum', color: 'from-orange-500/10 to-orange-600/5' },
    { title: 'Menopause', desc: 'Perimenopause markers, estrogen & HRT.', count: '11 Resources', path: '/learn?category=Menopause', color: 'from-indigo-500/10 to-indigo-600/5' },
    { title: 'Reproductive Health', desc: 'Gender-inclusive care, PCOS, & diagnostics.', count: '16 Resources', path: '/learn?category=Reproductive%20Health', color: 'from-emerald-500/10 to-emerald-600/5' },
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-[#3B1238]/5 via-[#FAF7F2] to-[#FAF7F2]">
        
        {/* Decorative Background Accents */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C87D8E]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Text Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C57B26]" />
                <span>Student-Led Reproductive Health & Research</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#3B1238] leading-[1.15] tracking-tight">
                EVE
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-[#C87D8E] font-sans mt-2">
                  Know your body. Understand your journey.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#2C1820]/80 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Evidence-based reproductive-health education, trusted research and safe spaces to learn, connect and grow.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/auth?mode=signup"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#3B1238] hover:bg-[#270B25] text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-5 h-5 text-[#C57B26]" />
                </Link>

                <Link
                  to="/learn"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white border border-[#3B1238]/20 hover:bg-[#3B1238]/5 text-[#3B1238] font-semibold text-base shadow-xs transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-5 h-5 text-[#B86B7D]" />
                  <span>Explore EVE</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#3B1238]/10 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#2C1820]/75 font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Academically Verified Articles
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#3B1238]" /> Protected Life-Cycle Spaces
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#C57B26]" /> Voluntary & Privacy First
                </span>
              </div>
            </div>

            {/* Right Hero Visual: Interactive Phase Ring Motif */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-[#3B1238]/10 flex flex-col items-center">
                <PhaseRingMotif
                  size="lg"
                  interactive={true}
                  activeStage={activeStage}
                  onSelectStage={setActiveStage}
                />
                <p className="text-center text-xs text-[#2C1820]/70 font-medium mt-6 max-w-xs">
                  Reproductive life stages are cyclical and interconnected. Tap any stage to explore.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MEDICAL DISCLAIMER BANNER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MedicalDisclaimer />
      </div>

      {/* DAILY DIGITAL FACT HIGHLIGHT */}
      {dailyFact && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DailyDigitalFactCard
            fact={dailyFact}
            onLearnMore={() => navigate('/learn')}
          />
        </section>
      )}

      {/* THE FOUR PILLARS OF EVE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B86B7D]">Core Framework</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
            The Four Pillars of EVE
          </h2>
          <p className="text-sm text-[#2C1820]/80">
            Guiding your personal health literacy through a continuous, supportive learning loop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* ASSESS */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[#3B1238]/10 hover:shadow-md transition-shadow space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-[#3B1238]/10 text-[#3B1238] flex items-center justify-center font-bold text-lg group-hover:bg-[#3B1238] group-hover:text-white transition-colors">
              <Search className="w-6 h-6 text-[#C57B26]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#3B1238]">1. ASSESS</h3>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 leading-relaxed">
              Discover what you know and identify knowledge gaps through quick, non-judgmental pre-assessments.
            </p>
            <Link to="/assessment" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
              Take Assessment <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* EDUCATE */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[#3B1238]/10 hover:shadow-md transition-shadow space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-[#C87D8E]/20 text-[#3B1238] flex items-center justify-center font-bold text-lg group-hover:bg-[#3B1238] group-hover:text-white transition-colors">
              <BookOpen className="w-6 h-6 text-[#B86B7D]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#3B1238]">2. EDUCATE</h3>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 leading-relaxed">
              Explore verified reproductive-health research created by student researchers and peer-reviewed by academics.
            </p>
            <Link to="/learn" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
              Browse Library <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* CONNECT */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[#3B1238]/10 hover:shadow-md transition-shadow space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#3B1238] flex items-center justify-center font-bold text-lg group-hover:bg-[#3B1238] group-hover:text-white transition-colors">
              <Users className="w-6 h-6 text-[#C57B26]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#3B1238]">3. CONNECT</h3>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 leading-relaxed">
              Join supportive, protected communities built around reproductive life stages, including Unbound.
            </p>
            <Link to="/community" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
              Join Communities <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* MEASURE */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xs border border-[#3B1238]/10 hover:shadow-md transition-shadow space-y-4 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#3B1238] flex items-center justify-center font-bold text-lg group-hover:bg-[#3B1238] group-hover:text-white transition-colors">
              <BarChart2 className="w-6 h-6 text-emerald-700" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#3B1238]">4. MEASURE</h3>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 leading-relaxed">
              Track learning progress and help EVE understand broader knowledge gaps through voluntary research.
            </p>
            <Link to="/insights" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
              See Insights <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL CATEGORIES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B86B7D]">Knowledge Hub</span>
            <h2 className="font-serif text-3xl font-extrabold text-[#3B1238] mt-1">
              Explore Life-Stage Categories
            </h2>
          </div>
          <Link
            to="/learn"
            className="text-xs font-semibold text-[#3B1238] hover:text-[#C57B26] flex items-center gap-1 bg-white px-4 py-2 rounded-xl border border-[#3B1238]/15 shadow-2xs"
          >
            View All Resources <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={cat.title}
              onClick={() => navigate(cat.path)}
              className="bg-white rounded-2xl p-6 border border-[#3B1238]/10 hover:border-[#3B1238]/30 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#B86B7D] bg-[#3B1238]/5 px-2.5 py-1 rounded-full">
                    {cat.count}
                  </span>
                  <span className="text-xs text-[#C57B26] font-bold">Stage 0{idx + 1}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#3B1238] group-hover:text-[#C57B26] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C1820]/75 leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#3B1238]">
                <span>Explore Category</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#C57B26]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED ARTICLES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B86B7D]">Featured Research</span>
            <h2 className="font-serif text-3xl font-extrabold text-[#3B1238]">
              Academically Verified Content
            </h2>
          </div>
          <Link to="/learn" className="text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
            Library →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((art) => (
            <div
              key={art.id}
              onClick={() => navigate(`/article/${art.id}`)}
              className="bg-white rounded-2xl p-6 border border-[#3B1238]/10 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#3B1238] bg-[#3B1238]/10 px-2.5 py-0.5 rounded-full">
                    {art.category}
                  </span>
                  <VerificationBadge status={art.verificationStatus} size="sm" />
                </div>

                <h3 className="font-serif text-lg font-bold text-[#3B1238] leading-snug hover:text-[#C57B26]">
                  {art.title}
                </h3>

                <p className="text-xs text-[#2C1820]/75 line-clamp-3 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600 font-mono">
                <span>By {art.author}</span>
                <span>{art.readingTimeMinutes} min read</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#3B1238] via-[#4A154B] to-[#270B25] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-center md:text-left z-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-100">
              Ready to understand your reproductive health?
            </h2>
            <p className="text-sm text-white/85 leading-relaxed">
              Join EVE today. Explore research, myth-bust misconceptions, and participate voluntarily in shaping better public health education.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 z-10 w-full sm:w-auto">
            <Link
              to="/auth?mode=signup"
              className="px-8 py-4 rounded-2xl bg-[#C57B26] hover:bg-[#B36B1F] text-white font-semibold text-sm shadow-lg transition-all text-center"
            >
              Create Free Account
            </Link>
            <Link
              to="/mythbusters"
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all text-center"
            >
              Play MythBusters
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
