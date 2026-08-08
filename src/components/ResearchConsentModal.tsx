import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ResearchConsentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConsentAndContinue: () => void;
  title?: string;
}

export const ResearchConsentModal: React.FC<ResearchConsentModalProps> = ({
  isOpen,
  onClose,
  onConsentAndContinue,
  title = 'Before you answer'
}) => {
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!isChecked) {
      setErrorMsg('Please check the consent box to proceed with voluntary research.');
      return;
    }
    setErrorMsg(null);
    onConsentAndContinue();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#3B1238]/15 p-6 sm:p-8 overflow-hidden">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#3B1238] via-[#C87D8E] to-[#C57B26]" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-200/50 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#3B1238]/10 text-[#3B1238]">
            <ShieldCheck className="w-6 h-6 text-[#3B1238]" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#3B1238]">
              {title}
            </h3>
            <span className="text-xs uppercase tracking-wider font-semibold text-[#B86B7D]">
              Voluntary Research Privacy Commitment
            </span>
          </div>
        </div>

        <div className="space-y-3 my-5 text-sm text-[#2C1820]/90 leading-relaxed bg-white p-4 rounded-xl border border-[#3B1238]/10 shadow-2xs">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p><strong>Your participation is voluntary.</strong> You are never required to answer.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p>Your answer may contribute to <strong>anonymised and aggregated</strong> reproductive-health research and educational insights.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#3B1238] shrink-0 mt-0.5" />
            <p>Your private community conversations are <strong>NOT part</strong> of this research dataset.</p>
          </div>
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p>You can decline and continue using EVE normally at any time.</p>
          </div>
        </div>

        {/* Checkbox */}
        <div className="my-5">
          <label className="flex items-start gap-3 p-3 rounded-xl border border-[#3B1238]/20 bg-white hover:bg-slate-50 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => {
                setIsChecked(e.target.checked);
                if (e.target.checked) setErrorMsg(null);
              }}
              className="mt-1 w-4 h-4 rounded border-gray-300 text-[#3B1238] focus:ring-[#3B1238]"
            />
            <span className="text-xs font-medium text-[#2C1820] leading-snug">
              I voluntarily consent to my questionnaire response being used in anonymised and aggregated research insights.
            </span>
          </label>
          {errorMsg && (
            <p className="flex items-center gap-1.5 text-xs text-rose-600 mt-2 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              {errorMsg}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2 border-t border-[#3B1238]/10">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Not Now
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#3B1238] hover:bg-[#270B25] text-white text-sm font-semibold shadow-md transition-all active:scale-95 cursor-pointer"
          >
            I Consent & Continue
          </button>
        </div>
      </div>
    </div>
  );
};
