import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MessageCircle, 
  ArrowLeft, 
  Send, 
  ThumbsUp, 
  Flag, 
  Sparkles, 
  ShieldAlert,
  FileCheck,
  CheckCircle2,
  Users
} from 'lucide-react';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';
import { ResearchConsentModal } from '../components/ResearchConsentModal';
import { ReportModal } from '../components/ReportModal';
import { getCommunityPosts, createCommunityPost, flagCommunityPost } from '../services/api';
import { CommunityPost } from '../types';

export const CommunityChannelPage: React.FC = () => {
  const { channelId = 'menstruation' } = useParams<{ channelId: string }>();
  
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [newPostContent, setNewPostContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  
  // Consent Modal State
  const [consentModalOpen, setConsentModalOpen] = useState<boolean>(false);
  const [selectedResearchQuestion, setSelectedResearchQuestion] = useState<any>(null);
  const [researchOptionSelected, setResearchOptionSelected] = useState<string | null>(null);
  const [researchAnswered, setResearchAnswered] = useState<boolean>(false);

  // Report Modal State
  const [reportModalOpen, setReportModalOpen] = useState<boolean>(false);
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);

  const isUnbound = channelId === 'unbound';

  const channelNames: Record<string, string> = {
    puberty: 'Puberty',
    menstruation: 'Menstruation',
    contraception: 'Contraceptives',
    childbirth: 'Childbirth & Postpartum',
    menopause: 'Menopause',
    unbound: 'UNBOUND'
  };

  const channelTitle = channelNames[channelId] || 'Community';

  useEffect(() => {
    setLoading(true);
    getCommunityPosts(channelId).then(res => {
      setPosts(res);
      setLoading(false);
    });
  }, [channelId]);

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    const created = await createCommunityPost(channelId, newPostContent);
    setPosts(prev => [created, ...prev]);
    setNewPostContent('');
  };

  const handleOpenReport = (postId: string) => {
    setReportingPostId(postId);
    setReportModalOpen(true);
  };

  const handleConfirmReport = async (reason: string) => {
    if (reportingPostId) {
      await flagCommunityPost(reportingPostId, reason);
      setPosts(prev => prev.map(p => p.id === reportingPostId ? { ...p, isFlagged: true, flagReason: reason } : p));
    }
  };

  const handleOpenResearchConsent = (rqData: any) => {
    setSelectedResearchQuestion(rqData);
    setConsentModalOpen(true);
  };

  const handleResearchConsentConfirmed = () => {
    setConsentModalOpen(false);
    setResearchAnswered(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <Link
          to="/community"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#3B1238] hover:text-[#C57B26]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Life-Cycle Communities
        </Link>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
          isUnbound ? 'bg-[#3D634E] text-white' : 'bg-[#3B1238] text-white'
        }`}>
          #{channelTitle}
        </span>
      </div>

      {/* CHANNEL HEADER */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-3 ${
        isUnbound
          ? 'bg-gradient-to-r from-[#3D634E] via-[#2F4F3E] to-[#253F32] text-white border-[#3D634E]'
          : 'bg-[#3B1238] text-white border-[#3B1238]'
      }`}>
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-amber-300" />
          <h1 className="font-serif text-3xl font-extrabold text-white">
            #{channelTitle}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans max-w-2xl">
          {isUnbound
            ? 'A dedicated inclusive space for transgender men, non-binary, intersex and genderfluid people who menstruate.'
            : `Anonymous peer-to-peer discussion and experience sharing for the ${channelTitle} life stage.`
          }
        </p>
      </div>

      {/* MEDICAL DISCLAIMER */}
      <MedicalDisclaimer compact={true} />

      {/* NEW POST INPUT FORM */}
      <form onSubmit={handlePostSubmit} className="bg-white p-4 sm:p-6 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#3B1238]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Post anonymously to #{channelTitle}</span>
        </div>
        
        <textarea
          rows={3}
          placeholder={`Share a thought, symptom question, or experience in #${channelTitle}...`}
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          className="w-full p-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#3B1238] text-sm text-[#2C1820]"
        />

        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] text-gray-500">
            🔒 Displayed as "Anonymous Student"
          </span>
          <button
            type="submit"
            disabled={!newPostContent.trim()}
            className="px-5 py-2.5 rounded-xl bg-[#3B1238] hover:bg-[#270B25] disabled:opacity-40 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Post</span>
            <Send className="w-3.5 h-3.5 text-[#C57B26]" />
          </button>
        </div>
      </form>

      {/* FEED OF POSTS */}
      <div className="space-y-6">
        {loading ? (
          <div className="py-12 text-center text-gray-500">Loading community feed...</div>
        ) : (
          posts.map((post) => {
            
            /* SPECIAL RENDERING FOR EMBEDDED EVE RESEARCH QUESTION */
            if (post.isResearchQuestion && post.researchQuestionData) {
              const rq = post.researchQuestionData;
              return (
                <div
                  key={post.id}
                  className="bg-gradient-to-br from-[#3B1238] to-[#270B25] text-white rounded-2xl p-6 border border-[#C87D8E]/30 shadow-lg space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#C57B26] text-white text-[11px] font-bold uppercase tracking-wider">
                      <FileCheck className="w-3.5 h-3.5" /> EVE Research Question
                    </span>
                    <span className="text-[11px] text-amber-200/90 font-mono">Voluntary Participation</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-bold text-amber-100">
                      "{rq.questionText}"
                    </h3>
                  </div>

                  {!researchAnswered ? (
                    <div className="space-y-3 pt-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {rq.options.map((opt: string, idx: number) => (
                          <button
                            key={idx}
                            onClick={() => setResearchOptionSelected(opt)}
                            className={`p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                              researchOptionSelected === opt
                                ? 'bg-[#C57B26] text-white border-amber-300'
                                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[11px] text-white/70">
                          Answers contribute to aggregated insights.
                        </span>
                        <button
                          onClick={() => handleOpenResearchConsent(rq)}
                          disabled={!researchOptionSelected}
                          className="px-5 py-2.5 rounded-xl bg-[#C57B26] hover:bg-[#B36B1F] disabled:opacity-50 text-white text-xs font-bold shadow-md cursor-pointer"
                        >
                          Answer Voluntarily
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-xs text-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>Thank you! Your voluntary response has been submitted with consent.</span>
                    </div>
                  )}
                </div>
              );
            }

            /* STANDARD COMMUNITY POST */
            return (
              <div
                key={post.id}
                className="bg-white rounded-2xl p-6 border border-[#3B1238]/10 shadow-2xs space-y-4"
              >
                {/* Author Info & Flag Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#3B1238]/10 text-[#3B1238] flex items-center justify-center font-serif text-xs font-bold">
                      {post.authorName.charAt(0)}
                    </div>
                    <div>
                      <span className="font-semibold text-xs text-[#3B1238] block">{post.authorName}</span>
                      <span className="text-[10px] text-gray-400 font-mono">{post.timestamp}</span>
                    </div>
                  </div>

                  {post.isFlagged ? (
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
                      ⚠ Under moderator review
                    </span>
                  ) : (
                    <button
                      onClick={() => handleOpenReport(post.id)}
                      className="text-gray-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 text-xs flex items-center gap-1 transition-colors"
                      title="Report Post"
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Report</span>
                    </button>
                  )}
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-[#2C1820]/90 leading-relaxed font-sans">
                  {post.content}
                </p>

                {/* Replies if present */}
                {post.replies && post.replies.length > 0 && (
                  <div className="pl-4 border-l-2 border-[#3B1238]/15 space-y-3 pt-2">
                    {post.replies.map(rep => (
                      <div key={rep.id} className="bg-[#FAF7F2] p-3 rounded-xl space-y-1 text-xs">
                        <div className="flex items-center justify-between text-gray-500 font-mono text-[10px]">
                          <strong className="text-[#3B1238]">{rep.authorName}</strong>
                          <span>{rep.timestamp}</span>
                        </div>
                        <p className="text-gray-700">{rep.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Footer Actions */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span className="flex items-center gap-1.5 cursor-pointer hover:text-[#3B1238]">
                    <ThumbsUp className="w-3.5 h-3.5" /> {post.likes} Likes
                  </span>
                  <span>{post.repliesCount} {post.repliesCount === 1 ? 'Reply' : 'Replies'}</span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CONSENT MODAL */}
      <ResearchConsentModal
        isOpen={consentModalOpen}
        onClose={() => setConsentModalOpen(false)}
        onConsentAndContinue={handleResearchConsentConfirmed}
      />

      {/* REPORT MODAL */}
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        onSubmitReport={handleConfirmReport}
      />

    </div>
  );
};
