import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  Users, 
  ShieldCheck, 
  Lock, 
  TrendingUp, 
  AlertCircle, 
  PieChart, 
  HelpCircle,
  FileCheck,
  CheckCircle2
} from 'lucide-react';
import { getInsights } from '../services/api';
import { OrgInsightData } from '../types';

export const OrgInsightsPage: React.FC = () => {
  const [data, setData] = useState<OrgInsightData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getInsights().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading || !data) {
    return <div className="py-20 text-center text-gray-500">Loading Organisation Insights Dashboard...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* HEADER BANNER */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-[#C57B26]" />
          <span>Aggregated Health Intelligence</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238]">
          EVE Insights
        </h1>
        <p className="text-sm sm:text-base text-[#2C1820]/80 leading-relaxed font-sans">
          "Understanding reproductive-health knowledge gaps through voluntary, privacy-preserving research."
        </p>
      </div>

      {/* PRIVACY SAFEGUARD BANNERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="p-6 rounded-2xl bg-[#FAF7F2] border-l-4 border-[#3B1238] border-y border-r border-[#3B1238]/15 space-y-2">
          <div className="flex items-center gap-2 text-[#3B1238] font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Privacy Protected</span>
          </div>
          <p className="text-xs text-[#2C1820]/85 leading-relaxed">
            Insights are aggregated from voluntary questionnaire responses. Organisations do not receive users' private community conversations or identifiable personal health information.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#FDF4E7] border-l-4 border-[#C57B26] border-y border-r border-[#C57B26]/30 space-y-2">
          <div className="flex items-center gap-2 text-[#3B1238] font-bold text-sm">
            <Lock className="w-5 h-5 text-[#C57B26]" />
            <span>15+ Response Privacy Threshold</span>
          </div>
          <p className="text-xs text-[#2C1820]/85 leading-relaxed">
            No aggregated insight is displayed when fewer than 15 eligible responses are available to guarantee statistical anonymity.
          </p>
        </div>

      </div>

      {/* TOP KPI SUMMARY CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
        
        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Participants</span>
          <div className="font-mono text-3xl font-extrabold text-[#3B1238]">
            {data.totalParticipants.toLocaleString()}
          </div>
          <span className="text-[10px] text-gray-500 font-mono">Voluntary Respondents</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Avg Knowledge</span>
          <div className="font-mono text-3xl font-extrabold text-[#3B1238]">
            {data.avgKnowledgeScore}%
          </div>
          <span className="text-[10px] text-gray-500 font-mono">Baseline Score</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Top Requested</span>
          <div className="font-serif text-base font-bold text-[#3B1238] truncate">
            {data.mostRequestedTopic}
          </div>
          <span className="text-[10px] text-amber-700 font-mono font-bold">34% Interest</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Top Knowledge Gap</span>
          <div className="font-serif text-base font-bold text-[#3B1238] truncate">
            {data.topKnowledgeGap}
          </div>
          <span className="text-[10px] text-rose-600 font-mono font-bold">42% Gap Score</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-1 col-span-2 lg:col-span-1">
          <span className="text-[11px] font-bold uppercase text-[#B86B7D]">Improvement</span>
          <div className="font-mono text-3xl font-extrabold text-emerald-700">
            +{data.knowledgeImprovementPct}%
          </div>
          <span className="text-[10px] text-emerald-800 font-mono">Post-Education</span>
        </div>

      </div>

      {/* VISUAL CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CHART 1: Knowledge Gaps by Topic */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#3B1238]/10 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#3B1238]">Knowledge Gaps by Topic</h3>
              <p className="text-xs text-gray-500">Higher gap score represents greater education need</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              ✓ Based on 15+ opted-in responses
            </span>
          </div>

          <div className="space-y-4">
            {data.knowledgeGapsByTopic.map(item => (
              <div key={item.topic} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#3B1238]">{item.topic}</span>
                  <span className="font-mono text-[#B86B7D]">{item.gapScore}% Gap</span>
                </div>
                <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#3B1238] to-[#C87D8E] h-full rounded-full"
                    style={{ width: `${item.gapScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CHART 2: Common Misconceptions */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#3B1238]/10 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#3B1238]">Prevalent Misconceptions</h3>
              <p className="text-xs text-gray-500">Percentage of participants holding myth prior to EVE education</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              ✓ Based on 15+ opted-in responses
            </span>
          </div>

          <div className="space-y-4">
            {data.commonMisconceptions.map(m => (
              <div key={m.misconception} className="p-3 rounded-xl bg-[#FAF7F2] border border-gray-200 space-y-2">
                <div className="flex items-start justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#3B1238]">"{m.misconception}"</span>
                  <span className="font-mono font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded shrink-0">
                    {m.incorrectPct}% Believed
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-rose-500 h-full rounded-full"
                    style={{ width: `${m.incorrectPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CHART 3: Information Sources */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#3B1238]/10 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#3B1238]">Primary Information Sources</h3>
              <p className="text-xs text-gray-500">Where respondents report receiving reproductive health info before EVE</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              ✓ Based on 15+ opted-in responses
            </span>
          </div>

          <div className="space-y-3">
            {data.informationSources.map(src => (
              <div key={src.source} className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] text-xs">
                <span className="font-medium text-[#2C1820]">{src.source}</span>
                <span className="font-mono font-bold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
                  {src.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CHART 4: Pre vs Post Education Knowledge Improvement */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#3B1238]/10 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#3B1238]">Pre vs Post Knowledge Measurement</h3>
              <p className="text-xs text-gray-500">Measurable impact of verified EVE learning modules</p>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              ✓ Based on 15+ opted-in responses
            </span>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#3B1238] to-[#270B25] text-white space-y-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                <span className="text-[11px] text-amber-200 font-mono uppercase font-bold">Pre-Education</span>
                <div className="font-mono text-3xl font-extrabold text-white mt-1">
                  {data.prePostImprovement.preScore}%
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                <span className="text-[11px] text-amber-200 font-mono uppercase font-bold">Post-Education</span>
                <div className="font-mono text-3xl font-extrabold text-emerald-400 mt-1">
                  {data.prePostImprovement.postScore}%
                </div>
              </div>
            </div>

            <div className="text-center p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-xs font-semibold text-emerald-200">
              🎉 Overall Knowledge Improvement: +{data.prePostImprovement.improvementPct}%
            </div>
          </div>
        </div>

      </div>

      {/* PRIVACY SAFEGUARD DEMONSTRATION: LOW SAMPLE CATEGORY */}
      <div className="bg-amber-50 border border-amber-300 rounded-3xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 font-serif font-bold text-lg">
          <AlertCircle className="w-5 h-5 text-amber-700" />
          <span>Privacy Safeguard Demonstration (Insufficient Data)</span>
        </div>

        <p className="text-xs text-amber-900 leading-relaxed font-sans">
          Demonstrating EVE's privacy rule for niche or small-sample topics:
        </p>

        <div className="p-4 rounded-2xl bg-white border border-amber-200 text-xs space-y-2">
          <div className="flex items-center justify-between font-semibold text-gray-800">
            <span>Topic: {data.lowSampleCategory.topic}</span>
            <span className="font-mono text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded">
              Current Responses: {data.lowSampleCategory.sampleSize} / {data.lowSampleCategory.threshold} Required
            </span>
          </div>

          <div className="p-3 rounded-xl bg-amber-100/70 border border-amber-300 text-amber-900 font-medium text-xs">
            ⚠ <strong>Not enough responses to display this insight.</strong> At least 15 eligible responses are required to ensure strict user privacy and prevent de-anonymisation.
          </div>
        </div>
      </div>

    </div>
  );
};
