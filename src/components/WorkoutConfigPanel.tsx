import React from 'react';
import {
  Difficulty,
  OverallLimitPreset,
  QuestionCountPreset,
  TimerPreset,
} from '../types';

interface WorkoutConfigPanelProps {
  defaultQuestionCount: number;
  countPreset: QuestionCountPreset;
  customCount: number;
  onCountPresetChange: (preset: QuestionCountPreset) => void;
  onCustomCountChange: (count: number) => void;

  timerPreset: TimerPreset;
  customTimerSeconds: number;
  onTimerPresetChange: (preset: TimerPreset) => void;
  onCustomTimerSecondsChange: (secs: number) => void;

  overallLimitPreset: OverallLimitPreset;
  customOverallMinutes: number;
  onOverallLimitPresetChange: (preset: OverallLimitPreset) => void;
  onCustomOverallMinutesChange: (mins: number) => void;

  difficulty: Difficulty;
  onDifficultyChange: (d: Difficulty) => void;
}

export const WorkoutConfigPanel: React.FC<WorkoutConfigPanelProps> = ({
  defaultQuestionCount,
  countPreset,
  customCount,
  onCountPresetChange,
  onCustomCountChange,
  timerPreset,
  customTimerSeconds,
  onTimerPresetChange,
  onCustomTimerSecondsChange,
  overallLimitPreset,
  customOverallMinutes,
  onOverallLimitPresetChange,
  onCustomOverallMinutesChange,
  difficulty,
  onDifficultyChange,
}) => {
  const pillBtn = (active: boolean) =>
    `h-10 px-3.5 rounded-xl text-xs sm:text-sm font-medium border transition whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'border-blue-600 bg-blue-600 text-white'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
    }`;

  return (
    <div className="space-y-5">
      {/* Question Count */}
      <div>
        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Question Count
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCountPresetChange('auto')}
            className={pillBtn(countPreset === 'auto')}
          >
            Auto ({defaultQuestionCount})
          </button>
          {(['10', '20', '30', '50', '100'] as const).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onCountPresetChange(n)}
              className={pillBtn(countPreset === n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onCountPresetChange('custom')}
            className={pillBtn(countPreset === 'custom')}
          >
            Custom
          </button>
        </div>

        {countPreset === 'custom' && (
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={200}
              value={customCount}
              onChange={(e) =>
                onCustomCountChange(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
              }
              aria-label="Custom question count"
              className="w-28 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">questions (1–200)</span>
          </div>
        )}
      </div>

      {/* Per-Question Timer */}
      <div>
        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Timer Per Question
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'none' as const, label: 'No timer' },
            { id: '5' as const, label: '5s' },
            { id: '10' as const, label: '10s' },
            { id: '15' as const, label: '15s' },
            { id: 'custom' as const, label: 'Custom' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onTimerPresetChange(item.id)}
              className={pillBtn(timerPreset === item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {timerPreset === 'custom' && (
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="number"
              min={3}
              max={180}
              value={customTimerSeconds}
              onChange={(e) =>
                onCustomTimerSecondsChange(
                  Math.max(3, Math.min(180, Number(e.target.value) || 10))
                )
              }
              aria-label="Custom seconds per question"
              className="w-28 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">seconds per question</span>
          </div>
        )}
      </div>

      {/* Overall Workout Time Limit */}
      <div>
        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Overall Workout Limit <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'none' as const, label: 'No limit' },
            { id: '5' as const, label: '5 min' },
            { id: '10' as const, label: '10 min' },
            { id: '15' as const, label: '15 min' },
            { id: 'custom' as const, label: 'Custom' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOverallLimitPresetChange(item.id)}
              className={pillBtn(overallLimitPreset === item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {overallLimitPreset === 'custom' && (
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={60}
              value={customOverallMinutes}
              onChange={(e) =>
                onCustomOverallMinutesChange(
                  Math.max(1, Math.min(60, Number(e.target.value) || 10))
                )
              }
              aria-label="Custom overall workout limit in minutes"
              className="w-28 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">minutes total</span>
          </div>
        )}
      </div>

      {/* Difficulty */}
      <div>
        <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Difficulty
        </label>
        <div className="grid grid-cols-3 gap-2 max-w-sm">
          {(['easy', 'medium', 'hard'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => onDifficultyChange(lvl)}
              className={`${pillBtn(difficulty === lvl)} capitalize`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
