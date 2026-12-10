import React, { useState } from 'react';
import { BookOpen, Play } from 'lucide-react';
import {
  AppSettings,
  CategoryId,
  CategorySpecificConfig,
  CubesRangePreset,
  Difficulty,
  FractionDirection,
  MultiplierRangePreset,
  OverallLimitPreset,
  PrimePracticeMode,
  QuestionCountPreset,
  SquaresRangePreset,
  TablesSelectionPreset,
  TimerPreset,
  WorkoutConfig,
} from '../types';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  DEFAULT_CATEGORY_CONFIG,
} from '../utils/mathEngine';
import { CategoryIcon } from './CategoryIcon';
import { LearnModeView } from './LearnModeView';
import { WorkoutConfigPanel } from './WorkoutConfigPanel';

interface PracticeSectionProps {
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  settings: AppSettings;
  onStartWorkout: (config: WorkoutConfig) => void;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  settings,
  onStartWorkout,
}) => {
  const [modeTab, setModeTab] = useState<'practice' | 'learn'>('practice');
  const [catConfig, setCatConfig] = useState<CategorySpecificConfig>(DEFAULT_CATEGORY_CONFIG);

  const [countPreset, setCountPreset] = useState<QuestionCountPreset>('auto');
  const [customCount, setCustomCount] = useState<number>(25);

  const [timerPreset, setTimerPreset] = useState<TimerPreset>(settings.defaultTimerPreset);
  const [customTimerSeconds, setCustomTimerSeconds] = useState<number>(
    settings.defaultCustomTimerSeconds
  );

  const [overallLimitPreset, setOverallLimitPreset] = useState<OverallLimitPreset>(
    settings.defaultOverallLimitMinutes
      ? [5, 10, 15].includes(settings.defaultOverallLimitMinutes)
        ? (String(settings.defaultOverallLimitMinutes) as OverallLimitPreset)
        : 'custom'
      : 'none'
  );
  const [customOverallMinutes, setCustomOverallMinutes] = useState<number>(
    settings.defaultOverallLimitMinutes ?? 10
  );

  const [difficulty, setDifficulty] = useState<Difficulty>(settings.defaultDifficulty);

  const meta = CATEGORY_META[selectedCategory];

  const toggleCustomTable = (t: number) => {
    setCatConfig((prev) => {
      const exists = prev.customTables.includes(t);
      const next = exists
        ? prev.customTables.filter((x) => x !== t)
        : [...prev.customTables, t].sort((a, b) => a - b);
      return {
        ...prev,
        customTables: next.length > 0 ? next : [t],
      };
    });
  };

  const togglePowerBase = (b: 2 | 3 | 5) => {
    setCatConfig((prev) => {
      const exists = prev.powersBases.includes(b);
      const next = exists
        ? prev.powersBases.filter((x) => x !== b)
        : [...prev.powersBases, b].sort((a, b2) => a - b2);
      return {
        ...prev,
        powersBases: next.length > 0 ? next : [b],
      };
    });
  };

  const handleStart = () => {
    const questionCount =
      countPreset === 'auto'
        ? settings.defaultQuestionCount
        : countPreset === 'custom'
        ? customCount
        : Number(countPreset);

    const perQuestionTimerSeconds =
      timerPreset === 'none'
        ? null
        : timerPreset === 'custom'
        ? customTimerSeconds
        : Number(timerPreset);

    const overallTimeLimitSeconds =
      overallLimitPreset === 'none'
        ? null
        : overallLimitPreset === 'custom'
        ? customOverallMinutes * 60
        : Number(overallLimitPreset) * 60;

    onStartWorkout({
      mode: 'single',
      categories: [selectedCategory],
      questionCount,
      perQuestionTimerSeconds,
      overallTimeLimitSeconds,
      difficulty,
      categoryConfig: catConfig,
    });
  };

  const segBtn = (active: boolean) =>
    `h-10 px-3 rounded-xl text-xs sm:text-sm font-medium border transition whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'border-blue-600 bg-blue-600 text-white'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
    }`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Category Selector Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {ALL_CATEGORIES.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`h-11 px-4 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <CategoryIcon category={cat} className="w-4 h-4 shrink-0" />
              <span>{CATEGORY_META[cat].shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Header + Practice / Learn Mode Switch */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {meta.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{meta.description}</p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 self-start sm:self-center shrink-0">
          <button
            type="button"
            onClick={() => setModeTab('practice')}
            className={`h-10 px-4 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition cursor-pointer ${
              modeTab === 'practice'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Practice Mode</span>
          </button>
          <button
            type="button"
            onClick={() => setModeTab('learn')}
            className={`h-10 px-4 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition cursor-pointer ${
              modeTab === 'learn'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Learn Mode</span>
          </button>
        </div>
      </div>

      {modeTab === 'learn' ? (
        <LearnModeView category={selectedCategory} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Category-Specific Options */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Topic Selection
            </h2>

            {selectedCategory === 'tables' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Tables to Practise
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'all', label: 'All (1–30)' },
                        { id: '1-10', label: '1–10' },
                        { id: '1-15', label: '1–15' },
                        { id: '1-20', label: '1–20' },
                        { id: 'single', label: 'Single Table' },
                        { id: 'custom', label: 'Custom' },
                      ] as { id: TablesSelectionPreset; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCatConfig((p) => ({ ...p, tablesPreset: opt.id }))
                        }
                        className={segBtn(catConfig.tablesPreset === opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {catConfig.tablesPreset === 'single' && (
                    <div className="mt-3 flex items-center gap-2">
                      <label htmlFor="single-table-pick" className="text-xs text-slate-500">
                        Select table:
                      </label>
                      <select
                        id="single-table-pick"
                        value={catConfig.singleTable}
                        onChange={(e) =>
                          setCatConfig((p) => ({
                            ...p,
                            singleTable: Number(e.target.value),
                          }))
                        }
                        className="h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm"
                      >
                        {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            Table of {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {catConfig.tablesPreset === 'custom' && (
                    <div className="mt-3 grid grid-cols-6 sm:grid-cols-10 gap-1.5">
                      {Array.from({ length: 30 }, (_, i) => i + 1).map((t) => {
                        const selected = catConfig.customTables.includes(t);
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => toggleCustomTable(t)}
                            className={`h-9 rounded-lg font-mono text-xs font-semibold border transition cursor-pointer ${
                              selected
                                ? 'border-blue-600 bg-blue-600 text-white'
                                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Multiplier Range
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: '1-10', label: '1–10' },
                        { id: '1-20', label: '1–20' },
                        { id: 'custom', label: 'Custom' },
                      ] as { id: MultiplierRangePreset; label: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setCatConfig((p) => ({ ...p, multiplierPreset: opt.id }))
                        }
                        className={segBtn(catConfig.multiplierPreset === opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {catConfig.multiplierPreset === 'custom' && (
                    <div className="mt-3 flex items-center gap-2 text-sm">
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={catConfig.multiplierMin}
                        onChange={(e) =>
                          setCatConfig((p) => ({
                            ...p,
                            multiplierMin: Math.max(1, Math.min(30, Number(e.target.value) || 1)),
                          }))
                        }
                        aria-label="Minimum multiplier"
                        className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                      />
                      <span className="text-slate-500">to</span>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={catConfig.multiplierMax}
                        onChange={(e) =>
                          setCatConfig((p) => ({
                            ...p,
                            multiplierMax: Math.max(1, Math.min(30, Number(e.target.value) || 10)),
                          }))
                        }
                        aria-label="Maximum multiplier"
                        className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedCategory === 'squares' && (
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Number Range (1–50)
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: '1-10', label: '1–10' },
                      { id: '1-20', label: '1–20' },
                      { id: '1-30', label: '1–30' },
                      { id: '1-40', label: '1–40' },
                      { id: '1-50', label: '1–50' },
                      { id: 'custom', label: 'Custom' },
                    ] as { id: SquaresRangePreset; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCatConfig((p) => ({ ...p, squaresPreset: opt.id }))
                      }
                      className={segBtn(catConfig.squaresPreset === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {catConfig.squaresPreset === 'custom' && (
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={catConfig.squaresMin}
                      onChange={(e) =>
                        setCatConfig((p) => ({
                          ...p,
                          squaresMin: Math.max(1, Math.min(50, Number(e.target.value) || 1)),
                        }))
                      }
                      aria-label="Minimum square base"
                      className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                    />
                    <span className="text-slate-500">to</span>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={catConfig.squaresMax}
                      onChange={(e) =>
                        setCatConfig((p) => ({
                          ...p,
                          squaresMax: Math.max(1, Math.min(50, Number(e.target.value) || 50)),
                        }))
                      }
                      aria-label="Maximum square base"
                      className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                )}
              </div>
            )}

            {selectedCategory === 'cubes' && (
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Number Range (1–30)
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: '1-10', label: '1–10' },
                      { id: '1-15', label: '1–15' },
                      { id: '1-20', label: '1–20' },
                      { id: '1-30', label: '1–30' },
                      { id: 'custom', label: 'Custom' },
                    ] as { id: CubesRangePreset; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCatConfig((p) => ({ ...p, cubesPreset: opt.id }))
                      }
                      className={segBtn(catConfig.cubesPreset === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {catConfig.cubesPreset === 'custom' && (
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={catConfig.cubesMin}
                      onChange={(e) =>
                        setCatConfig((p) => ({
                          ...p,
                          cubesMin: Math.max(1, Math.min(30, Number(e.target.value) || 1)),
                        }))
                      }
                      aria-label="Minimum cube base"
                      className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                    />
                    <span className="text-slate-500">to</span>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={catConfig.cubesMax}
                      onChange={(e) =>
                        setCatConfig((p) => ({
                          ...p,
                          cubesMax: Math.max(1, Math.min(30, Number(e.target.value) || 30)),
                        }))
                      }
                      aria-label="Maximum cube base"
                      className="w-20 h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                )}
              </div>
            )}

            {selectedCategory === 'powers' && (
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Select Bases (Exponents 1 to 6)
                </label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCatConfig((p) => ({ ...p, powersBases: [2, 3, 5] }))}
                    className={segBtn(catConfig.powersBases.length === 3)}
                  >
                    All (2, 3, 5)
                  </button>
                  {([2, 3, 5] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => togglePowerBase(b)}
                      className={segBtn(catConfig.powersBases.includes(b))}
                    >
                      Base {b}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedCategory === 'primes' && (
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Prime Practice Mode
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'both', label: 'Both Modes' },
                      { id: 'prime-check', label: 'Prime or Not Prime' },
                      { id: 'prime-recall', label: 'Prime Number Recall' },
                    ] as { id: PrimePracticeMode; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCatConfig((p) => ({ ...p, primeMode: opt.id }))
                      }
                      className={segBtn(catConfig.primeMode === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Covers numbers 1–200. Reminder: 1 is neither prime nor composite.
                </p>
              </div>
            )}

            {selectedCategory === 'fractions' && (
              <div>
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Conversion Direction
                </label>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'both', label: 'Both Directions' },
                      { id: 'frac-to-pct', label: 'Fraction → %' },
                      { id: 'pct-to-frac', label: '% → Fraction' },
                    ] as { id: FractionDirection; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCatConfig((p) => ({ ...p, fractionDirection: opt.id }))
                      }
                      className={segBtn(catConfig.fractionDirection === opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Equivalent fractions (e.g. 1/2 and 2/4) are accepted automatically.
                </p>
              </div>
            )}
          </div>

          {/* Workout Configuration */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Workout Configuration
            </h2>

            <WorkoutConfigPanel
              defaultQuestionCount={settings.defaultQuestionCount}
              countPreset={countPreset}
              customCount={customCount}
              onCountPresetChange={setCountPreset}
              onCustomCountChange={setCustomCount}
              timerPreset={timerPreset}
              customTimerSeconds={customTimerSeconds}
              onTimerPresetChange={setTimerPreset}
              onCustomTimerSecondsChange={setCustomTimerSeconds}
              overallLimitPreset={overallLimitPreset}
              customOverallMinutes={customOverallMinutes}
              onOverallLimitPresetChange={setOverallLimitPreset}
              onCustomOverallMinutesChange={setCustomOverallMinutes}
              difficulty={difficulty}
              onDifficultyChange={setDifficulty}
            />

            <button
              type="button"
              onClick={handleStart}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Start Practice</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
