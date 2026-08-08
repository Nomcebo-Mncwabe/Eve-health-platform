import React from 'react';
import { Sparkles } from 'lucide-react';

interface PhaseRingMotifProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
  activeStage?: string;
  onSelectStage?: (stage: string) => void;
  className?: string;
}

export const PHASES = [
  { id: 'Puberty', label: 'Puberty', color: '#D97706', description: 'Endocrine trigger & body growth' },
  { id: 'Menstruation', label: 'Menstruation', color: '#C87D8E', description: 'Cycle phases & vital signs' },
  { id: 'Contraception', label: 'Contraception', color: '#3B1238', description: 'Reproductive autonomy & efficacy' },
  { id: 'Childbirth & Postpartum', label: 'Childbirth & Postpartum', color: '#8B4513', description: 'Fourth trimester & healing' },
  { id: 'Menopause', label: 'Menopause', color: '#6B4C82', description: 'Perimenopause & hormonal shifts' },
];

export const PhaseRingMotif: React.FC<PhaseRingMotifProps> = ({
  size = 'md',
  interactive = false,
  activeStage,
  onSelectStage,
  className = ''
}) => {
  const sizeMap = {
    sm: { container: 'w-48 h-48', ring: 'w-40 h-40', center: 'w-20 h-20', text: 'text-xs' },
    md: { container: 'w-72 h-72', ring: 'w-64 h-64', center: 'w-32 h-32', text: 'text-sm' },
    lg: { container: 'w-96 h-96', ring: 'w-80 h-80', center: 'w-44 h-44', text: 'text-base' },
    xl: { container: 'w-[420px] h-[420px]', ring: 'w-[360px] h-[360px]', center: 'w-52 h-52', text: 'text-lg' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`relative flex items-center justify-center select-none ${currentSize.container} ${className}`}>
      {/* Outer Rotating Decorative Ring */}
      <div className={`absolute rounded-full border border-dashed border-[#3B1238]/20 animate-ring-slow ${currentSize.ring}`} />

      {/* Secondary Counter-rotating Ring */}
      <div className={`absolute rounded-full border border-dotted border-[#C87D8E]/30 animate-ring-reverse ${currentSize.ring}`} style={{ transform: 'scale(1.15)' }} />

      {/* Center Core Display */}
      <div className={`z-10 rounded-full bg-white/90 backdrop-blur-md border border-[#3B1238]/10 shadow-lg flex flex-col items-center justify-center text-center p-4 transition-all duration-300 ${currentSize.center}`}>
        <div className="w-8 h-8 rounded-full bg-[#3B1238]/10 flex items-center justify-center text-[#3B1238] mb-1">
          <Sparkles className="w-4 h-4 text-[#C57B26]" />
        </div>
        <span className="font-serif text-[#3B1238] font-bold text-lg leading-tight">EVE</span>
        <span className="text-[10px] uppercase tracking-widest text-[#B86B7D] font-semibold mt-0.5">Life Phases</span>
      </div>

      {/* 5 Phase Nodes placed around circle */}
      {PHASES.map((phase, index) => {
        const total = PHASES.length;
        const angle = (index * (360 / total) - 90) * (Math.PI / 180);
        
        // Radius percentages based on container size
        const radius = size === 'sm' ? 80 : size === 'md' ? 120 : size === 'lg' ? 150 : 180;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const isActive = activeStage === phase.id;

        return (
          <div
            key={phase.id}
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
            onClick={() => interactive && onSelectStage && onSelectStage(phase.id)}
            className={`absolute z-20 transition-all duration-300 group flex flex-col items-center ${
              interactive ? 'cursor-pointer hover:scale-110' : ''
            }`}
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-md border transition-all ${
                isActive
                  ? 'bg-[#3B1238] text-white border-[#C57B26] ring-4 ring-[#C57B26]/20 scale-110'
                  : 'bg-white text-[#3B1238] border-[#3B1238]/20 group-hover:border-[#3B1238]'
              }`}
            >
              {index + 1}
            </div>
            
            <span
              className={`mt-1 font-medium text-[11px] whitespace-nowrap px-2 py-0.5 rounded-full shadow-xs border ${
                isActive
                  ? 'bg-[#3B1238] text-white border-[#3B1238]'
                  : 'bg-white/90 text-[#2C1820] border-[#3B1238]/10 group-hover:bg-[#3B1238] group-hover:text-white'
              }`}
            >
              {phase.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
