import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface MedicalDisclaimerProps {
  compact?: boolean;
  className?: string;
}

export const MedicalDisclaimer: React.FC<MedicalDisclaimerProps> = ({ compact = false, className = '' }) => {
  if (compact) {
    return (
      <div className={`flex items-start gap-2 bg-[#FDF4E7] border border-[#C57B26]/30 text-[#2C1820] text-xs p-2.5 rounded-lg ${className}`}>
        <ShieldAlert className="w-4 h-4 text-[#C57B26] shrink-0 mt-0.5" />
        <p>
          <strong className="font-semibold text-[#3B1238]">Educational Platform Disclaimer:</strong> EVE provides evidence-based educational content and research insights. It does not provide medical diagnosis, treatment, or individual medical advice.
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-[#FAF7F2] border-l-4 border-[#C57B26] p-4 rounded-r-xl shadow-2xs border-y border-r border-[#3B1238]/10 text-sm ${className}`}>
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-[#FDF4E7] text-[#C57B26] shrink-0">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-[#3B1238] font-serif text-base mb-1">
            Important Educational Disclaimer
          </h4>
          <p className="text-[#2C1820]/80 leading-relaxed text-xs sm:text-sm">
            EVE is an educational, research, and community platform built to improve reproductive health literacy. 
            <strong> EVE is NOT a medical consultation service and does not provide individual medical diagnosis or personal medical treatment advice.</strong> Always consult an accredited healthcare practitioner for personal medical inquiries.
          </p>
        </div>
      </div>
    </div>
  );
};
