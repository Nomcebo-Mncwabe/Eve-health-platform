import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileCheck, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  Sparkles 
} from 'lucide-react';
import { ResearchConsentModal } from '../components/ResearchConsentModal';
import { getQuestionnaire, submitQuestionnaire } from '../services/api';
import { ResearchQuestion } from '../types';

export const ResearchQuestionnairePage: React.FC = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<ResearchQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [consentModalOpen, setConsentModalOpen] = useState<boolean>(false);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getQuestionnaire().then(res => {
      setQuestions(res);
      setLoading(false);
    });
  }, []);

  const currentQ = questions[currentIndex];

  const handleSelectAnswer = (val: string | number) => {
    if (!currentQ) return;
    setAnswers(prev => ({
      ...prev,
      [currentQ.id]: val
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleOpenConsent = () => {
    setConsentModalOpen(true);
  };

  const handleConsentAndSubmit = async () => {
    setConsentModalOpen(false);
    setLoading(true);
    const res = await submitQuestionnaire({
      consented: true,
      answers,
      timestamp: new Date().toISOString()
    });
    setAnsweredCount(res.answeredCount);
    setIsCompleted(true);
    setLoading(false);
  };

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading Voluntary Research Questionnaire...</div>;
  }

  const progressPct = questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {!isCompleted ? (
        <div className="space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold uppercase tracking-wider">
              <FileCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Voluntary Research Questionnaire</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
              Reproductive Health Knowledge Research
            </h1>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 max-w-lg mx-auto">
              Your voluntary participation helps identify community knowledge gaps to design better public health education initiatives.
            </p>
          </div>

          {/* Progress */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#3B1238]">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span className="font-mono text-[#B86B7D]">{progressPct}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-[#3B1238] h-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          {/* Question Card */}
          {currentQ && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#3B1238]/15 shadow-lg space-y-6">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-semibold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
                  Topic: {currentQ.category}
                </span>
                <span className="text-xs font-mono text-emerald-700 font-medium">Voluntary</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1238] leading-snug">
                {currentQ.questionText}
              </h3>

              {/* Multiple Choice */}
              {currentQ.type === 'multiple_choice' && currentQ.options && (
                <div className="space-y-2.5 pt-2">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = answers[currentQ.id] === opt;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectAnswer(opt)}
                        className={`w-full text-left p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#3B1238] text-white border-[#3B1238] shadow-md'
                            : 'bg-[#FAF7F2] text-[#2C1820] border-gray-200 hover:border-[#3B1238]/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Scale / Rating */}
              {currentQ.type === 'scale' && (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between text-xs text-gray-500 font-mono">
                    <span>1 = {currentQ.scaleMinLabel}</span>
                    <span>5 = {currentQ.scaleMaxLabel}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-3">
                    {[1, 2, 3, 4, 5].map((num) => {
                      const isSelected = answers[currentQ.id] === num;
                      return (
                        <button
                          key={num}
                          onClick={() => handleSelectAnswer(num)}
                          className={`p-4 rounded-2xl border text-center font-mono text-lg font-bold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#3B1238] text-white border-[#3B1238] shadow-md'
                              : 'bg-[#FAF7F2] text-[#2C1820] border-gray-200 hover:border-[#3B1238]/40'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Boolean */}
              {currentQ.type === 'boolean' && currentQ.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = answers[currentQ.id] === opt;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectAnswer(opt)}
                        className={`p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#3B1238] text-white border-[#3B1238] shadow-md'
                            : 'bg-[#FAF7F2] text-[#2C1820] border-gray-200 hover:border-[#3B1238]/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Optional Text */}
              {currentQ.type === 'text' && (
                <div className="space-y-2 pt-2">
                  <textarea
                    rows={4}
                    placeholder="Type your optional reflection here..."
                    value={(answers[currentQ.id] as string) || ''}
                    onChange={(e) => handleSelectAnswer(e.target.value)}
                    className="w-full p-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3B1238] text-sm text-[#2C1820]"
                  />
                </div>
              )}

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 disabled:opacity-40 hover:bg-gray-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>

                {currentIndex === questions.length - 1 ? (
                  <button
                    onClick={handleOpenConsent}
                    disabled={Object.keys(answers).length === 0}
                    className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Submit Questionnaire</span>
                    <ShieldCheck className="w-4 h-4 text-amber-300" />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    disabled={answers[currentQ.id] === undefined}
                    className="px-6 py-2.5 rounded-xl bg-[#3B1238] hover:bg-[#270B25] disabled:opacity-40 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4 text-[#C57B26]" />
                  </button>
                )}
              </div>

            </div>
          )}

        </div>
      ) : (
        /* RESEARCH PARTICIPATION COMPLETE VIEW */
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#3B1238]/15 shadow-xl space-y-6 text-center animate-in fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>

          <h2 className="font-serif text-3xl font-extrabold text-[#3B1238]">
            Thank you for contributing.
          </h2>

          <p className="text-sm text-[#2C1820]/80 max-w-md mx-auto leading-relaxed">
            "Your voluntary response helps EVE understand reproductive-health knowledge gaps and improve educational initiatives."
          </p>

          <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-gray-200 max-w-sm mx-auto font-mono text-xs text-[#3B1238] font-bold">
            {answeredCount} Voluntary Questions Answered
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 max-w-md mx-auto flex items-center gap-2 text-left">
            <Lock className="w-4 h-4 text-[#C57B26] shrink-0" />
            <p><strong>Privacy Safeguard:</strong> Your responses are used only according to the consent you provided and aggregated with 15+ responses.</p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3.5 rounded-2xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs sm:text-sm font-semibold shadow-md cursor-pointer"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* CONSENT MOMENT MODAL */}
      <ResearchConsentModal
        isOpen={consentModalOpen}
        onClose={() => setConsentModalOpen(false)}
        onConsentAndContinue={handleConsentAndSubmit}
        title="Consent Before Submission"
      />

    </div>
  );
};
