import React from 'react';
import { User, ShieldCheck, BarChart3, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { DemoViewMode } from '../types';

interface DemoModeBannerProps {
  currentMode: DemoViewMode;
  onChangeMode: (mode: DemoViewMode) => void;
}

export const DemoModeBanner: React.FC<DemoModeBannerProps> = ({
  currentMode,
  onChangeMode
}) => {
  return (
    <div className="bg-[#270B25] text-white py-2 px-4 border-b border-[#C87D8E]/30 text-xs shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#C57B26] text-white text-[10px] uppercase font-bold tracking-wider">
            <SlidersHorizontal className="w-3 h-3" />
            Hackathon Demo Mode
          </span>
          <span className="hidden md:inline text-amber-200/80 text-[11px]">
            Switch perspective to demonstrate EVE’s end-to-end data lifecycle:
          </span>
        </div>

        {/* View mode switcher pill tabs */}
        <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/10 gap-1">
          <button
            onClick={() => onChangeMode('USER')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              currentMode === 'USER'
                ? 'bg-[#3B1238] text-amber-200 border border-[#C87D8E]/40 shadow-xs'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>1. User Journey</span>
          </button>

          <button
            onClick={() => onChangeMode('ORGANISATION')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              currentMode === 'ORGANISATION'
                ? 'bg-[#3B1238] text-amber-200 border border-[#C87D8E]/40 shadow-xs'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
            <span>2. Org Insights</span>
          </button>

          <button
            onClick={() => onChangeMode('ADMIN')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              currentMode === 'ADMIN'
                ? 'bg-[#3B1238] text-amber-200 border border-[#C87D8E]/40 shadow-xs'
                : 'text-gray-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>3. Research / Admin</span>
          </button>
        </div>
      </div>
    </div>
  );
};
