import React from 'react';
import { Sparkles, ArrowRight, ExternalLink, BookOpen } from 'lucide-react';
import { DailyFact } from '../types';

interface DailyDigitalFactCardProps {
  fact: DailyFact;
  onLearnMore?: () => void;
  className?: string;
}

export const DailyDigitalFactCard: React.FC<DailyDigitalFactCardProps> = ({
  fact,
  onLearnMore,
  className = ''
}) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#3B1238] via-[#4A154B] to-[#270B25] text-white p-6 sm:p-8 shadow-xl border border-[#C87D8E]/20 ${className}`}>
      {/* Background Decorative Rings */}
      <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full border border-white/10 animate-ring-slow pointer-events-none" />
      <div className="absolute -left-10 -top-10 w-36 h-36 rounded-full border border-[#C57B26]/20 pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        {/* Header Tag */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-200 text-xs font-semibold tracking-wider uppercase border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#C57B26]" />
            <span>Daily Digital Fact</span>
          </div>

          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C87D8E]/20 text-[#F7E9EC] border border-[#C87D8E]/30 font-medium">
            {fact.category}
          </span>
        </div>

        {/* Fact Quote */}
        <div className="space-y-3">
          <h3 className="font-serif text-2xl sm:text-3xl text-amber-100 font-semibold leading-tight">
            "Did you know?"
          </h3>
          <p className="text-base sm:text-lg text-white/95 leading-relaxed font-sans font-normal">
            {fact.fact}
          </p>
        </div>

        {/* Source and Learn More Action */}
        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-amber-200/90 bg-black/20 px-3 py-1.5 rounded-lg border border-white/5 max-w-md">
            <BookOpen className="w-3.5 h-3.5 shrink-0 text-[#C57B26]" />
            <span className="font-mono text-[11px] truncate">
              <strong>Source:</strong> {fact.source}
            </span>
          </div>

          <button
            onClick={onLearnMore}
            className="group shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C57B26] hover:bg-[#B36B1F] text-white text-xs font-semibold shadow-md transition-all transform active:scale-95 cursor-pointer"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
