import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  HelpCircle, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  BookOpen, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { getQuiz, submitQuiz } from '../services/api';
import { QuizQuestion, QuizResult } from '../types';

export const KnowledgeAssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getQuiz().then(res => {
      setQuestions(res);
      setLoading(false);
    });
  }, []);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQ) return;
    setUserAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex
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

  const handleSubmitQuiz = async () => {
    setLoading(true);
    const res = await submitQuiz(userAnswers);
    setQuizResult(res);
    setIsCompleted(true);
    setLoading(false);
  };

  const handleRetake = () => {
    setUserAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
    setQuizResult(null);
  };

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading Knowledge Assessment...</div>;
  }

  const progressPct = questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {!isCompleted ? (
        /* QUIZ IN PROGRESS */
        <div className="space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5 text-[#C57B26]" />
              <span>ASSESS → EDUCATE → MEASURE</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
              Reproductive Health Knowledge Assessment
            </h1>
            <p className="text-xs sm:text-sm text-[#2C1820]/80 max-w-xl mx-auto">
              Evaluate your understanding across key reproductive life stages to discover strengths and learning gaps.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="bg-white p-4 rounded-2xl border border-[#3B1238]/10 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#3B1238]">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span className="font-mono text-[#B86B7D]">{progressPct}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#3B1238] h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          {currentQ && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#3B1238]/15 shadow-lg space-y-6">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-semibold text-[#3B1238] bg-[#3B1238]/10 px-3 py-1 rounded-full">
                  Topic: {currentQ.category}
                </span>
                <span className="text-xs text-gray-500 font-mono">
                  Select 1 option
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#3B1238] leading-snug">
                {currentQ.question}
              </h3>

              {/* 4 Answer Options */}
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const isSelected = userAnswers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#3B1238] text-white border-[#3B1238] shadow-md'
                          : 'bg-[#FAF7F2] text-[#2C1820] border-gray-200 hover:border-[#3B1238]/40 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold ${
                          isSelected ? 'bg-[#C57B26] text-white' : 'bg-gray-200 text-gray-700'
                        }`}>
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="text-xs sm:text-sm font-medium">{opt}</span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 text-amber-300" />}
                    </button>
                  );
                })}
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Previous
                </button>

                {currentIndex === questions.length - 1 ? (
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={Object.keys(userAnswers).length < questions.length}
                    className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Submit & See Results</span>
                    <Award className="w-4 h-4 text-amber-300" />
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    disabled={userAnswers[currentQ.id] === undefined}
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
        /* QUIZ RESULTS VIEW */
        quizResult && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#3B1238]/15 shadow-xl space-y-8 animate-in fade-in duration-300">
            
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto shadow-inner">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#3B1238]">
                Your Knowledge Score
              </h2>
              <p className="text-sm font-semibold text-emerald-700 bg-emerald-50 py-2 px-4 rounded-xl inline-block">
                🎉 Your knowledge improved by {quizResult.improvementPercentage}%!
              </p>
            </div>

            {/* Before / After Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200">
                <span className="text-xs uppercase font-bold text-gray-500 tracking-wider">Before</span>
                <div className="font-mono text-3xl font-extrabold text-gray-600 mt-1">
                  {quizResult.scoreBefore}%
                </div>
                <p className="text-[11px] text-gray-500 mt-1">Baseline Knowledge</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#3B1238] text-white shadow-lg border border-[#3B1238]">
                <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">After</span>
                <div className="font-mono text-4xl font-extrabold text-amber-200 mt-1">
                  {quizResult.scoreAfter}%
                </div>
                <p className="text-[11px] text-white/80 mt-1">Post-Assessment Score</p>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200">
                <span className="text-xs uppercase font-bold text-emerald-800 tracking-wider">Improvement</span>
                <div className="font-mono text-3xl font-extrabold text-emerald-700 mt-1">
                  +{quizResult.improvementPercentage}%
                </div>
                <p className="text-[11px] text-emerald-800 mt-1">Knowledge Growth</p>
              </div>
            </div>

            {/* Insights Breakdown */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-gray-200 space-y-1">
                  <span className="font-bold text-[#3B1238]">Strongest Topic:</span>
                  <p className="text-gray-700">{quizResult.strongestTopic}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-gray-200 space-y-1">
                  <span className="font-bold text-[#3B1238]">Topic to Explore Next:</span>
                  <p className="text-gray-700">{quizResult.nextTopicToExplore}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#3B1238]/5 border border-[#3B1238]/10 text-xs text-[#3B1238] flex items-center justify-between">
                <span>Questions answered correctly:</span>
                <strong className="font-mono text-sm">{quizResult.correctAnswersCount} / {quizResult.totalQuestions}</strong>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100">
              <button
                onClick={handleRetake}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Retake Assessment
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs sm:text-sm font-semibold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-4 h-4 text-[#C57B26]" />
              </button>
            </div>

          </div>
        )
      )}

    </div>
  );
};
