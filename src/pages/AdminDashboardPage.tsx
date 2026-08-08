import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, 
  FileEdit, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  Users, 
  BarChart2, 
  Trash2, 
  Check, 
  X,
  Sparkles
} from 'lucide-react';
import { VerificationBadge } from '../components/VerificationBadge';
import { getAdminStats } from '../services/api';
import { AdminStats } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getAdminStats().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  const handleDismissFlag = (id: string) => {
    if (data) {
      setData({
        ...data,
        flaggedPosts: data.flaggedPosts.filter((f: any) => f.id !== id),
        stats: { ...data.stats, flaggedPostsCount: Math.max(0, data.stats.flaggedPostsCount - 1) }
      });
    }
  };

  if (loading || !data) {
    return <div className="py-20 text-center text-gray-500">Loading Research & Admin Portal...</div>;
  }

  const { stats, articlesQueue, flaggedPosts } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER BANNER */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C57B26]" />
          <span>EVE Student Research & Peer-Review Portal</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
          Research & Academic Admin Portal
        </h1>
        <p className="text-xs sm:text-sm text-[#2C1820]/80">
          Internal management console for academic verification workflows, voluntary research datasets, and community moderation.
        </p>
      </div>

      {/* TOP METRICS CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Research Questions</span>
          <div className="font-mono text-3xl font-extrabold text-[#3B1238]">{stats.researchQuestionsCount}</div>
          <span className="text-[10px] text-gray-500 font-mono">Active Items</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Eligible Responses</span>
          <div className="font-mono text-3xl font-extrabold text-[#3B1238]">{stats.eligibleResponsesCount.toLocaleString()}</div>
          <span className="text-[10px] text-emerald-700 font-mono">Anonymised</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Under Review</span>
          <div className="font-mono text-3xl font-extrabold text-amber-600">{stats.articlesUnderReviewCount}</div>
          <span className="text-[10px] text-amber-700 font-mono">Peer Review</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Published Articles</span>
          <div className="font-mono text-3xl font-extrabold text-emerald-700">{stats.publishedArticlesCount}</div>
          <span className="text-[10px] text-emerald-800 font-mono">Verified</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1 col-span-2 md:col-span-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Flagged Posts</span>
          <div className="font-mono text-3xl font-extrabold text-rose-600">{stats.flaggedPostsCount}</div>
          <span className="text-[10px] text-rose-700 font-mono">Queue</span>
        </div>

      </div>

      {/* ARTICLE APPROVAL WORKFLOW QUEUE */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3B1238]/10 shadow-2xs space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#3B1238]">Research Article Verification Queue</h2>
            <p className="text-xs text-gray-500">DRAFT → UNDER REVIEW → VERIFIED → PUBLISHED</p>
          </div>
          <span className="text-xs font-mono font-semibold text-[#B86B7D] bg-[#3B1238]/5 px-3 py-1 rounded-full">
            {articlesQueue.length} Active Articles
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500 font-mono uppercase text-[10px]">
                <th className="py-3 px-4">Article Title</th>
                <th className="py-3 px-4">Student Researcher</th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4">Last Updated</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {articlesQueue.map((item: any) => (
                <tr key={item.id} className="hover:bg-[#FAF7F2]">
                  <td className="py-3.5 px-4 font-semibold text-[#3B1238]">{item.title}</td>
                  <td className="py-3.5 px-4 text-gray-600">{item.researcher}</td>
                  <td className="py-3.5 px-4">
                    <VerificationBadge status={item.status} size="sm" />
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-500">{item.date}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="px-3 py-1.5 rounded-lg bg-[#3B1238] text-white font-semibold text-[11px] hover:bg-[#270B25] cursor-pointer">
                      Review Content
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* MODERATION QUEUE FOR FLAGGED POSTS */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3B1238]/10 shadow-2xs space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#3B1238]">Community Moderation Queue</h2>
            <p className="text-xs text-gray-500">Flagged posts require review for misinformation or harassment</p>
          </div>
          <span className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            {flaggedPosts.length} Flagged
          </span>
        </div>

        {flaggedPosts.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-500">
            ✓ Moderation queue is clean! No flagged posts pending review.
          </div>
        ) : (
          <div className="space-y-4">
            {flaggedPosts.map((flag: any) => (
              <div key={flag.id} className="p-4 rounded-2xl bg-[#FAF7F2] border border-gray-200 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-[#3B1238]">Author: {flag.author}</span>
                  <span className="text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded font-bold">
                    Flagged for: {flag.reason}
                  </span>
                </div>

                <p className="text-xs text-gray-800 italic bg-white p-3 rounded-xl border border-gray-100">
                  "{flag.postContent}"
                </p>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-200">
                  <button
                    onClick={() => handleDismissFlag(flag.id)}
                    className="px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 text-xs font-medium hover:bg-gray-100 cursor-pointer"
                  >
                    Dismiss Flag
                  </button>
                  <button
                    onClick={() => handleDismissFlag(flag.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-medium hover:bg-rose-800 cursor-pointer"
                  >
                    Remove Post
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
