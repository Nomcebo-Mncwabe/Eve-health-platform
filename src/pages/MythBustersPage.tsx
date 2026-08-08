import React, { useEffect, useState } from 'react';
import { 
  HelpCircle, 
  Flame, 
  Award, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  BookOpen, 
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { getMyths, submitMythAnswer } from '../services/api';
import { MythItem } from '../types';

export const MythBustersPage: React.FC = () => {
  const [myths, setMyths] = useState<MythItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<boolean | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const [score, setScore] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  useEffect(() => {
    getMyths().then(res => {
      setMyths(res);
    });
  }, []);

  const currentMyth = myths[currentIndex];

  const handleSelectChoice = async (choice: boolean) => {
    if (isAnswered || !currentMyth) return;
    setSelectedChoice(choice);
    setIsAnswered(true);

    const res = await submitMythAnswer(currentMyth.id, choice);
    setIsCorrect(res.isCorrect);
    setStreak(res.streak);
    if (res.streak > bestStreak) setBestStreak(res.streak);

    setAnsweredCount(prev => prev + 1);
    if (res.isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedChoice(null);
    setIsCorrect(null);
    if (currentIndex < myths.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Loop or shuffle
      setCurrentIndex(0);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsAnswered(false);
    setSelectedChoice(null);
    setIsCorrect(null);
    setScore(0);
    setAnsweredCount(0);
    setStreak(0);
  };

  if (!currentMyth) {
    return <div className="py-20 text-center text-gray-500">Loading MythBusters game...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* HEADER TITLE */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C57B26]/10 text-[#C57B26] border border-[#C57B26]/30 text-xs font-semibold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Interactive Knowledge Challenge</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238]">
          MYTHBUSTERS
        </h1>
        <p className="text-sm sm:text-base text-[#2C1820]/80">
          "Think you know your reproductive health? Let's bust the myths with science."
        </p>
      </div>

      {/* GAME STATS BAR */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#3B1238]/10 shadow-2xs flex flex-wrap items-center justify-around gap-4 text-center font-mono">
        <div>
          <span className="text-[11px] font-sans font-bold text-[#B86B7D] uppercase block">Streak</span>
          <span className="text-xl sm:text-2xl font-extrabold text-orange-600 flex items-center justify-center gap-1">
            🔥 STREAK {streak}
          </span>
        </div>

        <div className="border-r border-gray-200 h-8 hidden sm:block" />

        <div>
          <span className="text-[11px] font-sans font-bold text-[#B86B7D] uppercase block">Score</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#3B1238]">
            {score} / {answeredCount}
          </span>
        </div>

        <div className="border-r border-gray-200 h-8 hidden sm:block" />

        <div>
          <span className="text-[11px] font-sans font-bold text-[#B86B7D] uppercase block">Best Streak</span>
          <span className="text-xl sm:text-2xl font-extrabold text-amber-600">
            {bestStreak}
          </span>
        </div>

        <div className="border-r border-gray-200 h-8 hidden sm:block" />

        <div>
          <span className="text-[11px] font-sans font-bold text-[#B86B7D] uppercase block">Card</span>
          <span className="text-xl sm:text-2xl font-extrabold text-gray-700">
            {currentIndex + 1} of {myths.length}
          </span>
        </div>
      </div>

      {/* MAIN MYTH CARD */}
      <div className="bg-gradient-to-br from-white via-white to-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#3B1238]/15 shadow-xl space-y-8 relative overflow-hidden">
        
        {/* Category Tag */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <span className="text-xs font-semibold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
            {currentMyth.category}
          </span>
          <span className="text-xs text-gray-500 font-mono">
            Statement #{currentIndex + 1}
          </span>
        </div>

        {/* Statement Box */}
        <div className="py-4 space-y-2 text-center sm:text-left">
          <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#3B1238] leading-snug">
            "{currentMyth.statement}"
          </h3>
        </div>

        {/* TRUE / FALSE ACTION BUTTONS */}
        {!isAnswered ? (
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button
              onClick={() => handleSelectChoice(true)}
              className="py-5 rounded-2xl bg-white border-2 border-emerald-500 hover:bg-emerald-500 hover:text-white text-emerald-700 font-serif text-xl sm:text-2xl font-bold shadow-md transition-all transform active:scale-95 cursor-pointer"
            >
              TRUE
            </button>
            <button
              onClick={() => handleSelectChoice(false)}
              className="py-5 rounded-2xl bg-white border-2 border-rose-500 hover:bg-rose-500 hover:text-white text-rose-700 font-serif text-xl sm:text-2xl font-bold shadow-md transition-all transform active:scale-95 cursor-pointer"
            >
              FALSE
            </button>
          </div>
        ) : (
          /* ANSWER REVEAL ANIMATED SECTION */
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Result Header */}
            <div className={`p-4 rounded-2xl flex items-center gap-3 ${
              isCorrect ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-rose-100 text-rose-900 border border-rose-300'
            }`}>
              {isCorrect ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0" />
              )}
              <div>
                <h4 className="font-serif text-xl font-bold">
                  {isCorrect ? '✓ You got it!' : "✕ Not quite — here's why."}
                </h4>
                <p className="text-xs font-sans font-medium">
                  The statement is actually <strong>{currentMyth.isTrue ? 'TRUE' : 'FALSE'}</strong>.
                </p>
              </div>
            </div>

            {/* Educational Explanation ("Why?") */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 space-y-3">
              <h5 className="font-serif text-lg font-bold text-[#3B1238] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C57B26]" /> Why?
              </h5>
              <p className="text-sm text-[#2C1820]/90 leading-relaxed font-sans">
                {currentMyth.explanation}
              </p>
              <p className="text-xs text-gray-600 italic bg-[#FAF7F2] p-3 rounded-xl">
                {currentMyth.why}
              </p>
            </div>

            {/* Source Reference */}
            <div className="flex items-center gap-2 text-xs text-gray-600 font-mono bg-white/80 p-3 rounded-xl border border-gray-200">
              <BookOpen className="w-4 h-4 text-[#C57B26] shrink-0" />
              <span><strong>Source:</strong> {currentMyth.source}</span>
            </div>

            {/* Next Myth Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNext}
                className="px-8 py-3.5 rounded-2xl bg-[#3B1238] hover:bg-[#270B25] text-white text-sm font-semibold shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Next Myth</span>
                <ArrowRight className="w-4 h-4 text-[#C57B26]" />
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Game Reset Action */}
      <div className="flex justify-center pt-4">
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-[#3B1238]"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Restart Game
        </button>
      </div>

    </div>
  );
};
