import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  Timer,
  X,
  XCircle,
} from 'lucide-react';
import {
  QuestionAttemptRecord,
  WorkoutConfig,
  WorkoutQuestion,
  WorkoutSessionResult,
} from '../types';
import { CATEGORY_META, validateAnswer } from '../utils/mathEngine';
import { formatCompactClock, getLocalDateString } from '../utils/storage';
import { NumericalKeypad } from './NumericalKeypad';

interface WorkoutSessionProps {
  config: WorkoutConfig;
  questions: WorkoutQuestion[];
  onComplete: (result: WorkoutSessionResult) => void;
  onExit: () => void;
}

export const WorkoutSession: React.FC<WorkoutSessionProps> = ({
  config,
  questions,
  onComplete,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [shakeTick, setShakeTick] = useState(0);

  const [isPaused, setIsPaused] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Timers
  const [overallElapsedSeconds, setOverallElapsedSeconds] = useState(0);
  const [questionSecondsLeft, setQuestionSecondsLeft] = useState<number | null>(
    config.perQuestionTimerSeconds
  );
  const [questionTimeExpired, setQuestionTimeExpired] = useState(false);

  // Attempt tracking
  const [completedCount, setCompletedCount] = useState(0);
  const [totalIncorrectAttempts, setTotalIncorrectAttempts] = useState(0);
  const [currentWrongAttempts, setCurrentWrongAttempts] = useState(0);
  const [currentWrongList, setCurrentWrongList] = useState<string[]>([]);

  const attemptRecordsRef = useRef<QuestionAttemptRecord[]>([]);
  const questionStartMsRef = useRef<number>(Date.now());
  const finishedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const timersActive = !isPaused && !showExitConfirm && feedback !== 'correct' && !finishedRef.current;

  // Overall timer + per-question timer tick
  useEffect(() => {
    if (!timersActive) return;

    const interval = window.setInterval(() => {
      setOverallElapsedSeconds((prev) => prev + 1);

      if (config.perQuestionTimerSeconds !== null) {
        setQuestionSecondsLeft((prev) => {
          if (prev === null) return null;
          if (prev <= 1) {
            setQuestionTimeExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timersActive, config.perQuestionTimerSeconds]);

  const handleDigit = useCallback(
    (char: string) => {
      if (isPaused || showExitConfirm || feedback === 'correct' || !currentQuestion) return;
      if (feedback === 'incorrect') setFeedback('idle');

      setInputValue((prev) => {
        if (prev.length >= 12) return prev;
        if (char === '.') {
          if (prev.includes('.')) return prev;
          return prev === '' ? '0.' : prev + '.';
        }
        if (char === '/') {
          if (prev === '' || prev.includes('/')) return prev;
          return prev + '/';
        }
        return prev + char;
      });
    },
    [isPaused, showExitConfirm, feedback, currentQuestion]
  );

  const handleBackspace = useCallback(() => {
    if (isPaused || showExitConfirm || feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');
    setInputValue((prev) => prev.slice(0, -1));
  }, [isPaused, showExitConfirm, feedback]);

  const handleClear = useCallback(() => {
    if (isPaused || showExitConfirm || feedback === 'correct') return;
    if (feedback === 'incorrect') setFeedback('idle');
    setInputValue('');
  }, [isPaused, showExitConfirm, feedback]);

  const finalizeSession = useCallback(
    (finalElapsedSeconds: number) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      const records = attemptRecordsRef.current;
      const firstTryCorrect = records.filter((r) => r.incorrectAttempts === 0).length;
      const wrongTotal = records.reduce((acc, r) => acc + r.incorrectAttempts, 0);
      const totalSubmissions = totalQuestions + wrongTotal;
      const accuracy =
        totalSubmissions > 0 ? Math.round((totalQuestions / totalSubmissions) * 100) : 100;
      const safeTotalSeconds = Math.max(1, finalElapsedSeconds);

      const sessionResult: WorkoutSessionResult = {
        id: `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        completedAt: new Date().toISOString(),
        localDate: getLocalDateString(),
        mode: config.mode,
        categories: config.categories,
        difficulty: config.difficulty,
        totalQuestions,
        firstTryCorrect,
        totalIncorrectAttempts: wrongTotal,
        accuracy,
        totalTimeSeconds: safeTotalSeconds,
        avgTimePerQuestionSeconds: Number((safeTotalSeconds / totalQuestions).toFixed(1)),
        incorrectQuestions: records
          .filter((r) => r.incorrectAttempts > 0)
          .map((r) => ({
            prompt: r.question.prompt,
            subPrompt: r.question.subPrompt,
            category: r.question.category,
            correctAnswer: r.question.displayAnswer,
            incorrectAttempts: r.incorrectAttempts,
            wrongAnswersEntered: r.wrongAnswersEntered,
          })),
      };

      onComplete(sessionResult);
    },
    [config, totalQuestions, onComplete]
  );

  const evaluateAnswer = useCallback(
    (submittedValue: string) => {
      if (
        isPaused ||
        showExitConfirm ||
        feedback === 'correct' ||
        !currentQuestion ||
        finishedRef.current
      ) {
        return;
      }

      const trimmed = submittedValue.trim();
      if (!trimmed) return;

      const isCorrect = validateAnswer(currentQuestion, trimmed);

      if (isCorrect) {
        setFeedback('correct');
        const spentMs = Math.max(200, Date.now() - questionStartMsRef.current);

        attemptRecordsRef.current.push({
          question: currentQuestion,
          incorrectAttempts: currentWrongAttempts,
          wrongAnswersEntered: currentWrongList,
          timeSpentMs: spentMs,
        });

        const nextCompleted = completedCount + 1;
        setCompletedCount(nextCompleted);

        window.setTimeout(() => {
          if (currentIndex + 1 >= totalQuestions) {
            finalizeSession(overallElapsedSeconds);
          } else {
            setCurrentIndex((prev) => prev + 1);
            setInputValue('');
            setFeedback('idle');
            setCurrentWrongAttempts(0);
            setCurrentWrongList([]);
            setQuestionSecondsLeft(config.perQuestionTimerSeconds);
            setQuestionTimeExpired(false);
            questionStartMsRef.current = Date.now();
          }
        }, 420);
      } else {
        // MANDATORY RULE: Never move to next question, never reveal answer, clear input, vibrate, shake, keep timers running!
        setFeedback('incorrect');
        setShakeTick((t) => t + 1);
        setTotalIncorrectAttempts((prev) => prev + 1);
        setCurrentWrongAttempts((prev) => prev + 1);
        setCurrentWrongList((prev) => [...prev, trimmed]);
        setInputValue('');

        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(35);
          } catch {
            // Ignore unsupported vibration errors
          }
        }
      }
    },
    [
      isPaused,
      showExitConfirm,
      feedback,
      currentQuestion,
      currentWrongAttempts,
      currentWrongList,
      completedCount,
      currentIndex,
      totalQuestions,
      overallElapsedSeconds,
      config.perQuestionTimerSeconds,
      finalizeSession,
    ]
  );

  const handleSubmit = useCallback(() => {
    evaluateAnswer(inputValue);
  }, [evaluateAnswer, inputValue]);

  const handlePrimeChoice = useCallback(
    (choice: 'prime' | 'not-prime') => {
      setInputValue(choice === 'prime' ? 'Prime' : 'Not Prime');
      evaluateAnswer(choice);
    },
    [evaluateAnswer]
  );

  // Physical keyboard support for desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isPaused || showExitConfirm || feedback === 'correct' || !currentQuestion) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (currentQuestion.inputType === 'prime-bool') {
        if (e.key === 'p' || e.key === 'P' || e.key === '1') {
          e.preventDefault();
          handlePrimeChoice('prime');
        } else if (e.key === 'n' || e.key === 'N' || e.key === '0' || e.key === '2') {
          e.preventDefault();
          handlePrimeChoice('not-prime');
        }
        return;
      }

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === '.' && currentQuestion.inputType === 'decimal') {
        e.preventDefault();
        handleDigit('.');
      } else if (e.key === '/' && currentQuestion.inputType === 'fraction') {
        e.preventDefault();
        handleDigit('/');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape' || e.key === 'Delete') {
        e.preventDefault();
        handleClear();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isPaused,
    showExitConfirm,
    feedback,
    currentQuestion,
    handleDigit,
    handleBackspace,
    handleClear,
    handleSubmit,
    handlePrimeChoice,
  ]);

  if (!currentQuestion) return null;

  const progressPct = Math.round((completedCount / totalQuestions) * 100);
  const overallLimitSeconds = config.overallTimeLimitSeconds;
  const overallRemaining =
    overallLimitSeconds !== null ? Math.max(0, overallLimitSeconds - overallElapsedSeconds) : null;
  const overallLimitExceeded =
    overallLimitSeconds !== null && overallElapsedSeconds >= overallLimitSeconds;

  return (
    <div className="min-h-[calc(100dvh-64px)] flex flex-col justify-between max-w-2xl mx-auto px-4 py-4 sm:py-6">
      {/* Top Workout Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
              ·
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[140px] sm:max-w-none">
              {CATEGORY_META[currentQuestion.category].shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume workout' : 'Pause workout'}
              className="h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              aria-label="Exit workout"
              className="h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800 text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Live Metrics & Timers */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completedCount} solved
            </span>
            <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-medium">
              <XCircle className="w-3.5 h-3.5" />
              {totalIncorrectAttempts} wrong
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono tabular-nums">
            {questionSecondsLeft !== null && (
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  questionTimeExpired
                    ? 'text-amber-600 dark:text-amber-400'
                    : questionSecondsLeft <= 3
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                {questionSecondsLeft}s
              </span>
            )}

            <span
              className={`inline-flex items-center gap-1 font-medium ${
                overallLimitExceeded
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {overallRemaining !== null
                ? `${formatCompactClock(overallRemaining)} left`
                : formatCompactClock(overallElapsedSeconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Center Question & Answer Display */}
      <div className="my-auto py-4 sm:py-6 flex flex-col items-center justify-center">
        {questionTimeExpired && (
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Question time expired — solve correctly to continue</span>
          </div>
        )}

        {overallLimitExceeded && (
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>Overall time limit reached — complete remaining questions</span>
          </div>
        )}

        <div
          key={`card-${currentIndex}-${shakeTick}`}
          className={`w-full rounded-2xl border bg-white dark:bg-slate-900 px-5 py-7 sm:py-9 text-center transition-colors duration-150 ${
            feedback === 'correct'
              ? 'border-emerald-500 dark:border-emerald-500 ring-2 ring-emerald-500/20'
              : feedback === 'incorrect'
              ? 'border-rose-500 dark:border-rose-500 ring-2 ring-rose-500/20 animate-shake'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <p className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white font-mono tabular-nums break-words">
            {currentQuestion.prompt}
          </p>

          {currentQuestion.subPrompt && (
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {currentQuestion.subPrompt}
            </p>
          )}

          {/* Answer Input Display (for non-binary inputs) */}
          {currentQuestion.inputType !== 'prime-bool' && (
            <div className="mt-6 max-w-xs mx-auto">
              <div
                role="textbox"
                aria-readonly="true"
                aria-label="Entered answer"
                className={`h-14 sm:h-16 rounded-xl border px-4 flex items-center justify-center font-mono tabular-nums text-2xl sm:text-3xl font-bold tracking-wider transition-colors ${
                  feedback === 'correct'
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                    : feedback === 'incorrect'
                    ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white'
                }`}
              >
                {inputValue ? (
                  <span>
                    {inputValue}
                    {currentQuestion.inputType === 'decimal' && (
                      <span className="text-slate-400 dark:text-slate-500 ml-0.5">%</span>
                    )}
                  </span>
                ) : (
                  <span className="text-slate-400 dark:text-slate-600 text-lg font-normal">
                    {currentQuestion.inputType === 'fraction'
                      ? 'e.g. 3/8'
                      : currentQuestion.inputType === 'decimal'
                      ? 'e.g. 12.5'
                      : 'Enter answer'}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Subtle Feedback Row */}
          <div className="mt-3 h-6 flex items-center justify-center">
            {feedback === 'correct' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Correct
              </span>
            )}
            {feedback === 'incorrect' && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600 dark:text-rose-400">
                <XCircle className="w-4 h-4" />
                Incorrect — try again
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Numerical Keypad */}
      <div className="pt-2 pb-1">
        <NumericalKeypad
          inputType={currentQuestion.inputType}
          value={inputValue}
          disabled={isPaused || showExitConfirm || feedback === 'correct'}
          onDigit={handleDigit}
          onBackspace={handleBackspace}
          onClear={handleClear}
          onSubmit={handleSubmit}
          onPrimeChoice={handlePrimeChoice}
        />
      </div>

      {/* Pause Overlay */}
      {isPaused && !showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Workout Paused</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Timers are paused. Question {currentIndex + 1} of {totalQuestions} is waiting.
            </p>
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => setIsPaused(false)}
                className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Play className="w-4 h-4" />
                Resume Workout
              </button>
              <button
                type="button"
                onClick={() => setShowExitConfirm(true)}
                className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition cursor-pointer"
              >
                Exit Workout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Exit Workout?</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              You have completed {completedCount} of {totalQuestions} questions. Exiting now will
              discard this session.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={onExit}
                className="flex-1 h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition cursor-pointer"
              >
                Exit Workout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
