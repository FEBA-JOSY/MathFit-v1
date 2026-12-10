import React from 'react';
import { ProgressData } from '../types';
import { CATEGORY_META } from '../utils/mathEngine';
import { formatDuration, getLocalDateString } from '../utils/storage';

interface ProgressSectionProps {
  progress: ProgressData;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({ progress }) => {
  const totalQuestions = progress.history.reduce((acc, s) => acc + s.totalQuestions, 0);
  const totalWrong = progress.history.reduce((acc, s) => acc + s.totalIncorrectAttempts, 0);
  const totalTimeSeconds = progress.history.reduce((acc, s) => acc + s.totalTimeSeconds, 0);

  const overallAccuracy =
    totalQuestions + totalWrong > 0
      ? Math.round((totalQuestions / (totalQuestions + totalWrong)) * 100)
      : null;

  // Build last 7 days activity
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateKey = getLocalDateString(d);
    const label = d.toLocaleDateString(undefined, { weekday: 'short' });
    const count = progress.history
      .filter((h) => h.localDate === dateKey)
      .reduce((acc, h) => acc + h.totalQuestions, 0);
    return { dateKey, label, count };
  });

  const maxDailyCount = Math.max(10, ...last7Days.map((d) => d.count));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Progress &amp; Streaks
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Your daily consistency, calculation accuracy, and completed sessions.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Current Streak</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {progress.currentStreak}{' '}
            <span className="text-xs font-medium text-slate-500 font-sans">
              {progress.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Longest Streak</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {progress.longestStreak}{' '}
            <span className="text-xs font-medium text-slate-500 font-sans">
              {progress.longestStreak === 1 ? 'day' : 'days'}
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Questions</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {totalQuestions}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Overall Accuracy</p>
          <p className="mt-1.5 text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">
            {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
          </p>
        </div>

        <div className="col-span-2 lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Practice Time</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {totalTimeSeconds > 0 ? formatDuration(totalTimeSeconds) : '0m'}
          </p>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Weekly Activity
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Questions solved (last 7 days)
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-40 pt-4">
          {last7Days.map((day) => {
            const pct = day.count > 0 ? Math.max(8, Math.round((day.count / maxDailyCount) * 100)) : 4;
            return (
              <div key={day.dateKey} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                  {day.count > 0 ? day.count : ''}
                </span>
                <div className="w-full max-w-[38px] flex-1 flex items-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      day.count > 0
                        ? 'bg-blue-600 dark:bg-blue-500'
                        : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">{day.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Workout History */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Recent Workout History
        </h2>

        {progress.history.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
            No completed workouts yet. Complete your first session to start your daily streak.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {progress.history.slice(0, 20).map((session) => {
              const label =
                session.mode === 'quick'
                  ? 'Quick Workout'
                  : session.mode === 'mixed'
                  ? `Mixed (${session.categories.length} topics)`
                  : CATEGORY_META[session.categories[0]]?.title || 'Practice';
              const dateLabel = new Date(session.completedAt).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={session.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {label}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {dateLabel} · <span className="capitalize">{session.difficulty}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tabular-nums">
                    <span className="text-slate-700 dark:text-slate-300">
                      {session.totalQuestions} Qs
                    </span>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold">
                      {session.accuracy}%
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {formatDuration(session.totalTimeSeconds)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
