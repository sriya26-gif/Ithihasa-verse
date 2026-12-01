import { ArrowRight, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { KEY_TERMS_PRIMER, QUIZ_QUESTIONS } from '../data/philosophyAndLearning';
import { recitationEngine } from '../utils/recitationEngine';

interface LearningStudioProps {
  bestQuizScore: number;
  onUpdateBestScore: (score: number) => void;
  onOpenVerse: (verseId: string) => void;
}

export function LearningStudio({
  bestQuizScore,
  onUpdateBestScore,
  onOpenVerse,
}: LearningStudioProps) {
  const [activeTab, setActiveTab] = useState<'quiz' | 'primer'>('quiz');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[questionIdx];

  const handleSelectAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      const nextScore = score + 1;
      setScore(nextScore);
      onUpdateBestScore(nextScore);
    }
  };

  const handleNextQuestion = () => {
    if (questionIdx + 1 >= QUIZ_QUESTIONS.length) {
      setQuizCompleted(true);
    } else {
      setQuestionIdx((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuestionIdx(0);
    setSelectedOption(null);
    setScore(0);
    setQuizCompleted(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
            Interactive Learning Studio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
            Quizzes, Sanskrit Roots & Script Primer
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
            Test your comprehension of Indian philosophical teachings and practice reading and
            pronouncing foundational Sanskrit and Telugu terms.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F4EFE5] dark:bg-[#231E19] rounded-md">
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'quiz'
                ? 'bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 shadow-sm'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Wisdom Quiz
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('primer')}
            className={`px-4 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'primer'
                ? 'bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 shadow-sm'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Sanskrit & Telugu Primer
          </button>
        </div>
      </div>

      {activeTab === 'quiz' ? (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span className="font-mono-tabular">
              Question {Math.min(questionIdx + 1, QUIZ_QUESTIONS.length)} of {QUIZ_QUESTIONS.length}
            </span>
            <span className="font-mono-tabular">
              Current Score: {score} · Personal Best: {bestQuizScore}/{QUIZ_QUESTIONS.length}
            </span>
          </div>

          {!quizCompleted ? (
            <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-6 sm:p-8 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                  {currentQuestion.question}
                </h2>
                {currentQuestion.sanskritPrompt && (
                  <div className="p-4 bg-[#FAF7F0] dark:bg-[#15120F] border border-stone-200 dark:border-stone-800 rounded-md space-y-1">
                    <p className="font-devanagari text-lg text-stone-900 dark:text-stone-100">
                      {currentQuestion.sanskritPrompt}
                    </p>
                    {currentQuestion.teluguPrompt && (
                      <p className="font-telugu text-sm text-stone-600 dark:text-stone-400">
                        {currentQuestion.teluguPrompt}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isChosen = idx === selectedOption;

                  let buttonStyle =
                    'bg-white dark:bg-[#15120F] border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-[#9A3412]';
                  if (isAnswered) {
                    if (isCorrect) {
                      buttonStyle =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-700 text-emerald-950 dark:text-emerald-200';
                    } else if (isChosen) {
                      buttonStyle =
                        'bg-red-50 dark:bg-red-950/40 border-red-700 text-red-950 dark:text-red-200';
                    } else {
                      buttonStyle =
                        'bg-white dark:bg-[#15120F] border-stone-200 dark:border-stone-800 text-stone-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectAnswer(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-md border text-sm transition-colors flex items-center justify-between gap-3 ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="pt-5 border-t border-stone-200 dark:border-stone-800 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Correct Insight'
                        : 'Explanation'}
                    </p>
                    <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                      {currentQuestion.explanationEn}
                    </p>
                    <p className="font-telugu text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {currentQuestion.explanationTe}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenVerse(currentQuestion.relatedVerseId)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                    >
                      Study Source Verse
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-[#FBF9F5] rounded-md transition-colors"
                    >
                      {questionIdx + 1 >= QUIZ_QUESTIONS.length
                        ? 'View Results'
                        : 'Next Question'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-8 text-center space-y-5">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A48]">
                Quiz Complete
              </p>
              <h2 className="font-display text-4xl font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                {score} / {QUIZ_QUESTIONS.length} Correct
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
                Every verse you explore builds deeper familiarity with Sanskrit vocabulary and
                Upanishadic philosophy.
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 rounded-md"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-[#FAF7F0] dark:bg-[#191612] border border-stone-200 dark:border-stone-800 rounded-md p-6">
            <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Foundational Philosophical Terms in Sanskrit, IAST & Telugu
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Click the speaker icon on any card to hear pronunciation and study how Devanagari and
              Telugu scripts represent the exact same Sanskrit phonemes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KEY_TERMS_PRIMER.map((term) => (
              <div
                key={term.id}
                className="p-5 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-devanagari text-2xl text-stone-900 dark:text-stone-100">
                        {term.devanagari}
                      </p>
                      <p className="font-telugu text-lg text-[#9A3412] dark:text-[#E07A48]">
                        {term.telugu}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => recitationEngine.speakWord(term.devanagari, 0.8)}
                      aria-label={`Pronounce ${term.iast}`}
                      className="p-2 rounded border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#9A3412] hover:text-[#9A3412]"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs italic text-stone-500 dark:text-stone-400">
                    {term.iast} · {term.literalRoot}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Tip: {term.pronunciationTip}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200 dark:border-stone-800 space-y-1.5 text-xs">
                  <p className="text-stone-800 dark:text-stone-200 font-medium">{term.meaningEn}</p>
                  <p className="font-telugu text-stone-600 dark:text-stone-400">
                    {term.meaningTe}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
