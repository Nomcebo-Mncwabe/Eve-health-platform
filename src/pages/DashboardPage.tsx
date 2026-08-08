import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Award, 
  Flame, 
  BookOpen, 
  HelpCircle, 
  FileCheck, 
  ArrowRight, 
  MessageCircle, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2,
  Clock,
  Compass
} from 'lucide-react';
import { DailyDigitalFactCard } from '../components/DailyDigitalFactCard';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { getUserProfile, getDailyFact, getArticles, getMyths } from '../services/api';
import { UserProfile, DailyFact, Article, MythItem } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [dailyFact, setDailyFact] = useState<DailyFact | null>(null);
  const [recommendedArticles, setRecommendedArticles] = useState<Article[]>([]);
  const [featuredMyth, setFeaturedMyth] = useState<MythItem | null>(null);

  useEffect(() => {
    getUserProfile().then(setProfile);
    getDailyFact().then(setDailyFact);
    getArticles().then(arts => setRecommendedArticles(arts.slice(0, 2)));
    getMyths().then(myths => setFeaturedMyth(myths[0]));
  }, []);

  if (!profile) {
    return <div className="p-12 text-center text-gray-500">Loading your EVE Dashboard...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* WELCOME BANNER */}
      <div className="bg-gradient-to-br from-[#3B1238] via-[#4A154B] to-[#270B25] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#C87D8E]/20">
        <div className="space-y-2 z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-200 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#C57B26]" />
            <span>Personal Learning Hub</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-100">
            Good morning, {profile.firstName}.
          </h1>
          <p className="text-sm text-white/85 font-sans leading-relaxed">
            "Every question you explore builds your knowledge."
          </p>
        </div>

        <div className="flex items-center gap-3 z-10 w-full sm:w-auto">
          <Link
            to="/assessment"
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#C57B26] hover:bg-[#B36B1F] text-white font-semibold text-xs sm:text-sm shadow-md transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Learning</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* KEY STATS DASHBOARD GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        
        {/* Knowledge Score */}
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[#B86B7D]">
            <span className="text-xs font-bold uppercase tracking-wider">Knowledge</span>
            <Award className="w-4 h-4 text-[#C57B26]" />
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
            {profile.knowledgeScore}%
          </div>
          <p className="text-[11px] text-gray-500">Assessment average</p>
        </div>

        {/* Learning Progress */}
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[#B86B7D]">
            <span className="text-xs font-bold uppercase tracking-wider">Topics</span>
            <Compass className="w-4 h-4 text-[#3B1238]" />
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
            {profile.topicsExploredCount}
          </div>
          <p className="text-[11px] text-gray-500">Life stages explored</p>
        </div>

        {/* MythBusters Streak */}
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[#B86B7D]">
            <span className="text-xs font-bold uppercase tracking-wider">Myth Streak</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold text-orange-600 flex items-center gap-1">
            🔥 {profile.mythStreak}
          </div>
          <p className="text-[11px] text-gray-500">Best streak: {profile.bestStreak}</p>
        </div>

        {/* Research Participation */}
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-[#B86B7D]">
            <span className="text-xs font-bold uppercase tracking-wider">Research</span>
            <FileCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold text-emerald-800">
            {profile.researchQuestionsAnswered}
          </div>
          <p className="text-[11px] text-gray-500">Voluntary answers</p>
        </div>

        {/* Articles Read */}
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-[#B86B7D]">
            <span className="text-xs font-bold uppercase tracking-wider">Articles</span>
            <BookOpen className="w-4 h-4 text-[#3B1238]" />
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
            {profile.articlesReadCount}
          </div>
          <p className="text-[11px] text-gray-500">Verified reads</p>
        </div>

      </div>

      {/* DAILY DIGITAL FACT */}
      {dailyFact && (
        <DailyDigitalFactCard
          fact={dailyFact}
          onLearnMore={() => navigate('/learn')}
        />
      )}

      {/* TWO COLUMN CONTENT LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols): Recommended Learning & Myth Challenge */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Recommended Learning */}
          <div className="bg-white p-6 rounded-2xl border border-[#3B1238]/10 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#3B1238]">Recommended Learning</h3>
                <p className="text-xs text-gray-600">Tailored to your knowledge gaps and recent explorations</p>
              </div>
              <Link to="/learn" className="text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]">
                View All →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendedArticles.map(art => (
                <div
                  key={art.id}
                  onClick={() => navigate(`/article/${art.id}`)}
                  className="p-4 rounded-xl border border-gray-200 hover:border-[#3B1238]/40 bg-[#FAF7F2]/50 hover:bg-white transition-all cursor-pointer space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-semibold text-[#3B1238] bg-[#3B1238]/10 px-2 py-0.5 rounded-full">
                      {art.category}
                    </span>
                    <h4 className="font-serif text-base font-bold text-[#3B1238] leading-snug">
                      {art.title}
                    </h4>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {art.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 font-mono border-t border-gray-200/60">
                    <span>{art.readingTimeMinutes} min read</span>
                    <span className="text-[#3B1238] font-bold">Read Article →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MythBusters Daily Challenge Card */}
          {featuredMyth && (
            <div className="bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-amber-500/10 p-6 rounded-2xl border border-[#C57B26]/30 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C57B26] text-white text-xs font-bold uppercase tracking-wider">
                  <HelpCircle className="w-3.5 h-3.5" /> MythBusters Challenge
                </span>
                <span className="font-mono text-xs font-bold text-orange-600">Streak: 🔥 {profile.mythStreak}</span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#B86B7D] uppercase tracking-wider">True or False?</p>
                <h4 className="font-serif text-xl font-bold text-[#3B1238]">
                  "{featuredMyth.statement}"
                </h4>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-gray-600 font-medium">Test your knowledge now in MythBusters game!</span>
                <Link
                  to="/mythbusters"
                  className="px-5 py-2.5 rounded-xl bg-[#3B1238] text-white text-xs font-semibold hover:bg-[#270B25] shadow-xs"
                >
                  Play Game →
                </Link>
              </div>
            </div>
          )}

        </div>

        {/* Right Column (4 cols): Community Activity & Topics Progress */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Recently Explored Categories */}
          <div className="bg-white p-6 rounded-2xl border border-[#3B1238]/10 shadow-xs space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#3B1238] border-b border-gray-100 pb-3">
              Explored Life Stages
            </h3>
            <div className="space-y-2.5">
              {profile.recentlyExploredCategories.map(cat => (
                <div key={cat} className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF7F2] border border-gray-100 text-xs font-medium text-[#2C1820]">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    {cat}
                  </span>
                  <Link to={`/learn?category=${encodeURIComponent(cat)}`} className="text-[#3B1238] hover:text-[#C57B26] font-semibold">
                    Review
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Community Activity Preview */}
          <div className="bg-white p-6 rounded-2xl border border-[#3B1238]/10 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#3B1238]">Life-Cycle Community</h3>
              <MessageCircle className="w-4 h-4 text-[#B86B7D]" />
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Connect with peers navigating similar life stages in protected, anonymous channels.
            </p>

            <div className="p-3 rounded-xl bg-[#EBF3EE] border border-[#3D634E]/30 text-xs space-y-1">
              <span className="font-bold text-[#3D634E]">Unbound Community Space</span>
              <p className="text-[#2C1820]/80">Dedicated space for trans men, non-binary, intersex & genderfluid people who menstruate.</p>
            </div>

            <Link
              to="/community"
              className="block w-full text-center py-2.5 rounded-xl border border-[#3B1238] text-[#3B1238] hover:bg-[#3B1238] hover:text-white text-xs font-semibold transition-colors"
            >
              Enter Community Hub
            </Link>
          </div>

          {/* Medical Disclaimer Callout */}
          <MedicalDisclaimer compact={true} />

        </div>

      </div>

    </div>
  );
};
