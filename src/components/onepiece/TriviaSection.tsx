import React, { useState } from 'react';
import { Trophy, Check, X, RotateCcw, Award, Skull, Sparkles, ArrowRight } from 'lucide-react';
import { GRAND_LINE_QUIZ } from '../../data/onePieceData';

export const TriviaSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const question = GRAND_LINE_QUIZ[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (hasSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || hasSubmitted) return;
    setHasSubmitted(true);
    if (selectedOption === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < GRAND_LINE_QUIZ.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setHasSubmitted(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setHasSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  const getRankDetails = (finalScore: number) => {
    if (finalScore === 8) {
      return {
        rank: 'PIRATE KING (KAIZOKU-Ō)',
        bounty: '฿5,564,800,000',
        badgeColor: 'text-amber-400 bg-amber-500/20 border-amber-400/50',
        desc: 'You have conquered the entire Grand Line, discovered Laugh Tale, and mastered the secrets of the Void Century!',
      };
    } else if (finalScore >= 6) {
      return {
        rank: 'EMPEROR OF THE SEA (YONKO)',
        bounty: '฿3,500,000,000',
        badgeColor: 'text-red-400 bg-red-500/20 border-red-400/50',
        desc: 'A supreme ruler of the New World. The World Government trembles at your immense willpower and profound lore mastery!',
      };
    } else if (finalScore >= 4) {
      return {
        rank: 'WORST GENERATION SUPERNOVA',
        bounty: '฿470,000,000',
        badgeColor: 'text-purple-400 bg-purple-500/20 border-purple-400/50',
        desc: 'A fearsome rookie who pierced through the Red Line into Sabaody! You have great potential to conquer the sea.',
      };
    } else if (finalScore >= 2) {
      return {
        rank: 'GRAND LINE ROOKIE',
        bounty: '฿80,000,000',
        badgeColor: 'text-sky-400 bg-sky-500/20 border-sky-400/50',
        desc: 'You navigated Reverse Mountain and survived Paradise, but the true horrors of the New World await you!',
      };
    } else {
      return {
        rank: 'EAST BLUE CABIN BOY',
        bounty: '฿50',
        badgeColor: 'text-stone-400 bg-stone-800 border-stone-700',
        desc: 'Still polishing the deck on Buggy’s flagship. Review your Poneglyphs and try the exam once more!',
      };
    }
  };

  const rank = getRankDetails(score);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-stone-100">
              The Grand Line Certification Exam
            </h2>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            Test your comprehensive mastery of One Piece lore to earn your official Pirate Title and Marine Bounty Rank
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
          <span>8 Lore Inquiries</span>
          <span aria-hidden="true">·</span>
          <span>Passing Score: 6/8</span>
        </div>
      </div>

      {!isFinished ? (
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 lg:p-8 shadow-2xl max-w-2xl mx-auto space-y-6">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between text-xs border-b border-stone-800 pb-3">
            <span className="font-mono text-stone-400">
              Question {currentIdx + 1} of {GRAND_LINE_QUIZ.length}
            </span>
            <span className="font-mono font-bold text-amber-400">
              Current Score: {score}
            </span>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-100 leading-snug">
              {question.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;

              let btnStyle = 'bg-stone-950 border-stone-800 text-stone-300 hover:border-stone-700';
              if (hasSubmitted) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-950/60 border-emerald-500/70 text-emerald-200';
                } else if (isSelected) {
                  btnStyle = 'bg-red-950/60 border-red-500/70 text-red-200';
                }
              } else if (isSelected) {
                btnStyle = 'bg-amber-500/10 border-amber-500/60 text-amber-300 ring-1 ring-amber-500/40';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs font-medium transition flex items-center justify-between ${btnStyle}`}
                >
                  <span>{option}</span>
                  {hasSubmitted && isCorrect && (
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                  )}
                  {hasSubmitted && isSelected && !isCorrect && (
                    <X className="w-4 h-4 text-red-400 stroke-[3]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation if submitted */}
          {hasSubmitted && (
            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 text-xs space-y-1 animate-in fade-in">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
                Lore Master Explanation:
              </span>
              <p className="text-stone-300 leading-relaxed">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Action Button */}
          <div className="pt-2 flex justify-end">
            {!hasSubmitted ? (
              <button
                type="button"
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="px-6 py-2.5 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs disabled:opacity-50 transition shadow"
              >
                Confirm Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 text-xs transition shadow flex items-center gap-1.5"
              >
                <span>{currentIdx + 1 === GRAND_LINE_QUIZ.length ? 'Calculate Rank' : 'Next Inquest'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Screen */
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 max-w-xl mx-auto shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400 shadow-xl">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-stone-400 font-mono block">
              Exam Complete • Final Score: {score} / {GRAND_LINE_QUIZ.length}
            </span>
            <div className={`inline-block px-4 py-1.5 rounded-full border text-sm font-serif font-black tracking-wider mt-2 ${rank.badgeColor}`}>
              {rank.rank}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-2">
            <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider block">
              Calculated Marine Bounty
            </span>
            <span className="font-mono text-2xl font-black text-amber-400">
              {rank.bounty}
            </span>
            <p className="text-xs text-stone-300 font-serif italic pt-1">
              "{rank.desc}"
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="px-6 py-2.5 rounded-xl font-bold bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs transition flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Grand Line Exam</span>
          </button>
        </div>
      )}
    </section>
  );
};
