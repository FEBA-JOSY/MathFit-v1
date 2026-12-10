import React, { useState } from 'react';
import { Check, Moon, Sun, Trash2 } from 'lucide-react';
import {
  AppSettings,
  CategoryId,
  Difficulty,
  TimerPreset,
} from '../types';
import { ALL_CATEGORIES, CATEGORY_META } from '../utils/mathEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsSectionProps {
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onResetProgress: () => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  settings,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const btnClass = (active: boolean) =>
    `h-10 px-3.5 rounded-xl text-xs sm:text-sm font-medium border transition whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'border-blue-600 bg-blue-600 text-white'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
    }`;

  const toggleQuickCategory = (cat: CategoryId) => {
    const exists = settings.quickWorkoutCategories.includes(cat);
    const next = exists
      ? settings.quickWorkoutCategories.filter((c) => c !== cat)
      : [...settings.quickWorkoutCategories, cat];
    if (next.length === 0) return; // Require at least 1 category for Quick Workout
    onUpdateSettings({ ...settings, quickWorkoutCategories: next });
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Customize appearance, default Quick Workout preferences, and local data.
        </p>
      </div>

      {/* Appearance */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Theme Mode</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Switch between light and dark display.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, theme: 'light' })}
              className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                settings.theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, theme: 'dark' })}
              className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer ${
                settings.theme === 'dark'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Install App (Offline Ready)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Add MATHFIT to your home screen or desktop for offline practice.
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </div>

      {/* Default Workout Preferences */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Default Workout Preferences
        </h2>

        {/* Default Question Count */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Default Question Count (Auto)
          </label>
          <div className="flex flex-wrap gap-2">
            {[10, 20, 30, 50, 100].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, defaultQuestionCount: count })
                }
                className={btnClass(settings.defaultQuestionCount === count)}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        {/* Default Timer */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Default Per-Question Timer
          </label>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'none', label: 'No timer' },
                { id: '5', label: '5s' },
                { id: '10', label: '10s' },
                { id: '15', label: '15s' },
                { id: 'custom', label: 'Custom' },
              ] as { id: TimerPreset; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, defaultTimerPreset: opt.id })
                }
                className={btnClass(settings.defaultTimerPreset === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {settings.defaultTimerPreset === 'custom' && (
            <div className="mt-2.5 flex items-center gap-2">
              <input
                type="number"
                min={3}
                max={180}
                value={settings.defaultCustomTimerSeconds}
                onChange={(e) =>
                  onUpdateSettings({
                    ...settings,
                    defaultCustomTimerSeconds: Math.max(
                      3,
                      Math.min(180, Number(e.target.value) || 10)
                    ),
                  })
                }
                aria-label="Default custom seconds per question"
                className="w-24 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm"
              />
              <span className="text-xs text-slate-500 dark:text-slate-400">
                seconds per question
              </span>
            </div>
          )}
        </div>

        {/* Default Overall Limit */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Default Overall Workout Limit
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { val: null, label: 'No limit' },
              { val: 5, label: '5 min' },
              { val: 10, label: '10 min' },
              { val: 15, label: '15 min' },
            ].map((opt) => (
              <button
                key={String(opt.val)}
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, defaultOverallLimitMinutes: opt.val })
                }
                className={btnClass(settings.defaultOverallLimitMinutes === opt.val)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Default Difficulty */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Default Difficulty
          </label>
          <div className="grid grid-cols-3 gap-2 max-w-sm">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onUpdateSettings({ ...settings, defaultDifficulty: lvl })}
                className={`${btnClass(settings.defaultDifficulty === lvl)} capitalize`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Workout Categories */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
            Quick Workout Categories
          </label>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Choose which topics are included when tapping Start Quick Workout.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ALL_CATEGORIES.map((cat) => {
              const checked = settings.quickWorkoutCategories.includes(cat);
              return (
                <label
                  key={cat}
                  className={`flex items-center justify-between p-3 rounded-xl border text-sm cursor-pointer transition select-none ${
                    checked
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-slate-900 dark:text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span className="font-medium">{CATEGORY_META[cat].title}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleQuickCategory(cat)}
                    className="sr-only"
                  />
                  <span
                    className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      checked
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reset Progress */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Reset Local Progress
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Clears your daily streak, longest streak, and workout history on this device.
          </p>
          {resetDone && (
            <p className="mt-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              All progress data has been reset.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="h-11 px-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/70 font-semibold text-sm inline-flex items-center justify-center gap-2 transition shrink-0 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Reset Progress</span>
        </button>
      </div>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Reset All Progress?
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              This will permanently erase your daily streak, workout history, and accuracy stats
              stored on this browser. Your settings will remain.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="flex-1 h-11 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="flex-1 h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
