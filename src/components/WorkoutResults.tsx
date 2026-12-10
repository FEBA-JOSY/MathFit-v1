import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Home,
  RotateCcw,
} from 'lucide-react';
import { WorkoutSessionResult } from '../types';
import { CATEGORY_META } from '../utils/mathEngine';
import { formatDuration } from '../utils/storage';

interface WorkoutResultsProps {
  result: WorkoutSessionResult;
  onPracticeAgain: () => void;
  onBackHome: () => void;
}

export const WorkoutResults: React.FC<WorkoutResultsProps> = ({
  result,
  onPracticeAgain,
  onBackHome,
}) => {
  const [showReview, setShowReview] = useState(result.incorrectQuestions.length > 0);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Workout Completed</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Session Summary
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {result.mode === 'quick'
                ? 'Quick Workout'
                : result.mode === 'mixed'
                ? 'Mixed Workout'
                : CATEGORY_META[result.categories[0]]?.title}{' '}
              · <span className="capitalize">{result.difficulty}</span>
            </p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Questions Completed</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {result.totalQuestions}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Solved First Try</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              {result.firstTryCorrect}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Incorrect Attempts</p>
            <p className="mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums">
              {result.totalIncorrectAttempts}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Accuracy</p>
            <p className="mt-1 text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">
              {result.accuracy}%
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Total Time</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {formatDuration(result.totalTimeSeconds)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Avg / Question</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {result.avgTimePerQuestionSeconds}s
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={onPracticeAgain}
            className="h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practise Again</span>
          </button>

          <button
            type="button"
            onClick={() => setShowReview((s) => !s)}
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>Review Incorrect ({result.incorrectQuestions.length})</span>
            {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Review Incorrect Attempts Section */}
      {showReview && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Review Incorrect Attempts
          </h2>
          {result.incorrectQuestions.length === 0 ? (
            <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400">
              Clean sweep — you answered every question correctly on your first attempt.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {result.incorrectQuestions.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-base font-semibold text-slate-900 dark:text-white font-mono">
                      {item.prompt}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {CATEGORY_META[item.category].shortTitle} · {item.incorrectAttempts} wrong{' '}
                      {item.incorrectAttempts === 1 ? 'attempt' : 'attempts'} (entered:{' '}
                      <span className="font-mono text-rose-600 dark:text-rose-400">
                        {item.wrongAnswersEntered.join(', ')}
                      </span>
                      )
                    </p>
                  </div>
                  <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums shrink-0">
                    Answer: {item.correctAnswer}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
