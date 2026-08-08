import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  Share2, 
  ThumbsUp, 
  ThumbsDown, 
  ExternalLink,
  Sparkles,
  Award
} from 'lucide-react';
import { VerificationBadge } from '../components/VerificationBadge';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { getArticleById } from '../services/api';
import { Article } from '../types';

export const ArticleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [feedbackGiven, setFeedbackGiven] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getArticleById(id).then(art => {
        setArticle(art);
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading article content...</div>;
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#3B1238]">Article Not Found</h2>
        <p className="text-sm text-gray-600">The requested article could not be located in EVE's repository.</p>
        <Link to="/learn" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3B1238] text-white text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Library
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Back Button & Top Meta */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Knowledge Library
        </Link>

        <span className="text-xs font-semibold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
          {article.category}
        </span>
      </div>

      {/* ARTICLE HEADER */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <VerificationBadge status={article.verificationStatus} size="lg" />
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-mono">
            <Clock className="w-3.5 h-3.5" /> {article.readingTimeMinutes} min read
          </span>
          <span className="text-xs text-gray-400 font-mono">• Published {article.publishedDate}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238] leading-tight">
          {article.title}
        </h1>

        <div className="p-4 rounded-2xl bg-[#3B1238]/5 border border-[#3B1238]/10 flex items-center justify-between text-xs sm:text-sm text-[#3B1238]">
          <div className="flex items-center gap-2 font-medium">
            <Award className="w-4 h-4 text-[#C57B26]" />
            <span>Research Authors: <strong>{article.author}</strong></span>
          </div>
          <span className="font-mono text-[11px] text-[#B86B7D] hidden sm:inline">EVE Academic Peer-Reviewed</span>
        </div>
      </header>

      {/* ARTICLE OVERVIEW BOX */}
      <div className="bg-[#FDF4E7] p-6 rounded-2xl border border-[#C57B26]/30 space-y-2">
        <h3 className="font-serif text-lg font-bold text-[#3B1238] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#C57B26]" /> Overview
        </h3>
        <p className="text-sm text-[#2C1820]/90 leading-relaxed font-sans">
          {article.overview}
        </p>
      </div>

      {/* KEY TAKEAWAYS */}
      <div className="bg-white p-6 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-3">
        <h3 className="font-serif text-lg font-bold text-[#3B1238]">Key Takeaways</h3>
        <ul className="space-y-2">
          {article.keyTakeaways.map((takeaway, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2C1820]/90 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{takeaway}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* MAIN CONTENT BODY */}
      <div className="bg-white p-8 rounded-3xl border border-[#3B1238]/10 shadow-xs text-[#2C1820] leading-relaxed space-y-6 text-sm sm:text-base font-sans">
        {article.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.trim().startsWith('###')) {
            return (
              <h3 key={idx} className="font-serif text-2xl font-bold text-[#3B1238] pt-4 border-t border-gray-100">
                {paragraph.replace('###', '').trim()}
              </h3>
            );
          }
          return (
            <p key={idx} className="text-[#2C1820]/90">
              {paragraph.trim()}
            </p>
          );
        })}
      </div>

      {/* SOURCES AND REFERENCES (Prominently Visible) */}
      <section className="bg-[#FAF7F2] p-6 sm:p-8 rounded-2xl border border-[#3B1238]/15 space-y-4">
        <div className="flex items-center justify-between border-b border-[#3B1238]/10 pb-3">
          <h3 className="font-serif text-xl font-bold text-[#3B1238]">
            Sources & References
          </h3>
          <span className="text-xs font-mono text-[#B86B7D] font-semibold">
            {article.sources.length} Academic References
          </span>
        </div>

        <p className="text-xs text-gray-600">
          EVE content is grounded in transparent peer-reviewed literature and public health agency guidelines:
        </p>

        <ul className="space-y-3">
          {article.sources.map((src, idx) => (
            <li key={idx} className="p-3 rounded-xl bg-white border border-gray-200 text-xs space-y-1">
              <div className="font-semibold text-[#3B1238] flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#3B1238]/10 text-[#3B1238] flex items-center justify-center font-mono text-[10px] shrink-0 font-bold">
                  {idx + 1}
                </span>
                <span>{src.title}</span>
              </div>
              {src.publication && (
                <div className="text-[11px] text-gray-500 font-mono pl-7">
                  Publication: {src.publication}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* HELPFUL FEEDBACK & QUIZ PROMPT */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-6 text-center">
        
        <div className="space-y-3">
          <h4 className="font-serif text-lg font-bold text-[#3B1238]">Was this educational article helpful?</h4>
          {feedbackGiven ? (
            <div className="text-xs text-emerald-700 font-semibold bg-emerald-50 py-2 px-4 rounded-xl inline-block">
              ✓ Thank you for your feedback! Your response helps improve EVE resources.
            </div>
          ) : (
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setFeedbackGiven(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 hover:border-[#3B1238] text-xs font-semibold text-[#3B1238] transition-colors"
              >
                <ThumbsUp className="w-4 h-4 text-emerald-600" /> Yes
              </button>
              <button
                onClick={() => setFeedbackGiven(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 hover:border-rose-400 text-xs font-semibold text-gray-700 transition-colors"
              >
                <ThumbsDown className="w-4 h-4 text-rose-500" /> Not really
              </button>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <span className="text-xs uppercase font-bold text-[#B86B7D]">Assess → Educate → Measure</span>
            <p className="text-xs text-gray-600">Ready to test what you learned in this article?</p>
          </div>

          <Link
            to="/assessment"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Test What You Learned</span>
            <HelpCircle className="w-4 h-4 text-[#C57B26]" />
          </Link>
        </div>

      </div>

      {/* MEDICAL DISCLAIMER */}
      <MedicalDisclaimer />

    </article>
  );
};
