import React from 'react';
import { ArrowRight, Play, SlidersHorizontal } from 'lucide-react';
import { CategoryId, ProgressData } from '../types';
import { ALL_CATEGORIES, CATEGORY_META } from '../utils/mathEngine';
import { formatDuration, getLocalDateString } from '../utils/storage';
import { CategoryIcon } from './CategoryIcon';

interface HomeDashboardProps {
  progress: ProgressData;
  onStartQuickWorkout: () => void;
  onCreateCustomWorkout: () => void;
  onOpenCategory: (category: CategoryId) => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  progress,
  onStartQuickWorkout,
  onCreateCustomWorkout,
  onOpenCategory,
}) => {
  const todayStr = getLocalDateString();
  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const todaySessions = progress.history.filter((s) => s.localDate === todayStr);
  const todayQuestions = todaySessions.reduce((acc, s) => acc + s.totalQuestions, 0);
  const todayWrong = todaySessions.reduce((acc, s) => acc + s.totalIncorrectAttempts, 0);
  const todayTimeSeconds = todaySessions.reduce((acc, s) => acc + s.totalTimeSeconds, 0);
  const todayAccuracy =
    todayQuestions + todayWrong > 0
      ? Math.round((todayQuestions / (todayQuestions + todayWrong)) * 100)
      : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Greeting & Primary Workout Actions */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              {formattedDate}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {getGreeting()}, ready for your daily maths workout?
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              10–15 minutes of focused mental calculation practice for IBPS, SBI, and RRB speed.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartQuickWorkout}
              className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Quick Workout</span>
            </button>

            <button
              type="button"
              onClick={onCreateCustomWorkout}
              className="h-12 px-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm inline-flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Create Custom Workout</span>
            </button>
          </div>
        </div>

        {/* Today's Metrics Row */}
        <div className="mt-7 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Daily Streak</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {progress.currentStreak}{' '}
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400 font-sans">
                {progress.currentStreak === 1 ? 'day' : 'days'}
              </span>
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Questions</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {todayQuestions}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Accuracy</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {todayAccuracy !== null ? `${todayAccuracy}%` : '—'}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Today&apos;s Practice Time</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {todayTimeSeconds > 0 ? formatDuration(todayTimeSeconds) : '0m'}
            </p>
          </div>
        </div>
      </section>

      {/* Six Practice Category Cards */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Practice Categories
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Practice &amp; Learn Modes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            return (
              <div
                key={cat}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <CategoryIcon category={cat} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {meta.rangeLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {meta.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {meta.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCategory(cat)}
                  className="w-full h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-600 hover:border-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:border-blue-600 text-slate-900 dark:text-slate-100 font-semibold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <span>Practise</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
