import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AppSettings,
  CategoryId,
  Difficulty,
  FractionDirection,
  MixedCategoryRanges,
  OverallLimitPreset,
  QuestionCountPreset,
  TimerPreset,
  WorkoutConfig,
} from '../types';
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  createDefaultMixedRanges,
  DEFAULT_CATEGORY_CONFIG,
  FRACTION_CONVERSIONS,
} from '../utils/mathEngine';
import { CategoryIcon } from './CategoryIcon';
import { WorkoutConfigPanel } from './WorkoutConfigPanel';

interface MixedWorkoutSectionProps {
  settings: AppSettings;
  onStartWorkout: (config: WorkoutConfig) => void;
}

interface RangeDrafts {
  tablesStart: string;
  tablesEnd: string;
  multiplierStart: string;
  multiplierEnd: string;
  squaresStart: string;
  squaresEnd: string;
  cubesStart: string;
  cubesEnd: string;
  powersExpStart: string;
  powersExpEnd: string;
  primesStart: string;
  primesEnd: string;
}

function toDrafts(r: MixedCategoryRanges): RangeDrafts {
  return {
    tablesStart: String(r.tablesStart),
    tablesEnd: String(r.tablesEnd),
    multiplierStart: String(r.multiplierStart),
    multiplierEnd: String(r.multiplierEnd),
    squaresStart: String(r.squaresStart),
    squaresEnd: String(r.squaresEnd),
    cubesStart: String(r.cubesStart),
    cubesEnd: String(r.cubesEnd),
    powersExpStart: String(r.powersExpStart),
    powersExpEnd: String(r.powersExpEnd),
    primesStart: String(r.primesStart),
    primesEnd: String(r.primesEnd),
  };
}

function clampInt(raw: string, min: number, max: number, fallback: number): number {
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export const MixedWorkoutSection: React.FC<MixedWorkoutSectionProps> = ({
  settings,
  onStartWorkout,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    settings.quickWorkoutCategories.length > 0
      ? settings.quickWorkoutCategories
      : [...ALL_CATEGORIES]
  );

  const [countPreset, setCountPreset] = useState<QuestionCountPreset>('auto');
  const [customCount, setCustomCount] = useState<number>(30);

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

  const [mixedRanges, setMixedRanges] = useState<MixedCategoryRanges>(() =>
    createDefaultMixedRanges(settings.defaultDifficulty)
  );
  const [drafts, setDrafts] = useState<RangeDrafts>(() =>
    toDrafts(createDefaultMixedRanges(settings.defaultDifficulty))
  );
  const [expandedCategory, setExpandedCategory] = useState<CategoryId | null>(null);
  const [showFractionValues, setShowFractionValues] = useState(false);

  const allSelected = selectedCategories.length === ALL_CATEGORIES.length;

  const toggleCategory = (cat: CategoryId) => {
    setSelectedCategories((prev) => {
      const removing = prev.includes(cat);
      if (removing && expandedCategory === cat) {
        setExpandedCategory(null);
      }
      return removing ? prev.filter((c) => c !== cat) : [...prev, cat];
    });
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedCategories([]);
      setExpandedCategory(null);
    } else {
      setSelectedCategories([...ALL_CATEGORIES]);
    }
  };

  const updateNumericDraft = (
    field: keyof RangeDrafts,
    value: string,
    min: number,
    max: number
  ) => {
    setDrafts((prev) => ({ ...prev, [field]: value }));
    const parsed = Number.parseInt(value, 10);
    if (Number.isFinite(parsed)) {
      const clamped = Math.max(min, Math.min(max, parsed));
      setMixedRanges((prev) => ({ ...prev, [field]: clamped }));
    }
  };

  const commitNumericDraft = (
    field: keyof RangeDrafts,
    min: number,
    max: number,
    fallback: number
  ) => {
    const clamped = clampInt(drafts[field], min, max, fallback);
    setDrafts((prev) => ({ ...prev, [field]: String(clamped) }));
    setMixedRanges((prev) => ({ ...prev, [field]: clamped }));
  };

  const resetCategoryRange = (cat: CategoryId) => {
    const def = createDefaultMixedRanges(difficulty);
    setMixedRanges((prev) => {
      const next = { ...prev };
      if (cat === 'tables') {
        next.tablesStart = def.tablesStart;
        next.tablesEnd = def.tablesEnd;
        next.multiplierStart = def.multiplierStart;
        next.multiplierEnd = def.multiplierEnd;
      } else if (cat === 'squares') {
        next.squaresStart = def.squaresStart;
        next.squaresEnd = def.squaresEnd;
      } else if (cat === 'cubes') {
        next.cubesStart = def.cubesStart;
        next.cubesEnd = def.cubesEnd;
      } else if (cat === 'powers') {
        next.powersBaseStart = def.powersBaseStart;
        next.powersBaseEnd = def.powersBaseEnd;
        next.powersExpStart = def.powersExpStart;
        next.powersExpEnd = def.powersExpEnd;
      } else if (cat === 'primes') {
        next.primesStart = def.primesStart;
        next.primesEnd = def.primesEnd;
      } else if (cat === 'fractions') {
        next.fractionDirection = def.fractionDirection;
        next.fractionDifficulty = def.fractionDifficulty;
        next.selectedFractionKeys = null;
      }
      setDrafts(toDrafts(next));
      return next;
    });
  };

  const getActiveRangeSummary = (cat: CategoryId): string => {
    switch (cat) {
      case 'tables': {
        const t1 = Math.min(mixedRanges.tablesStart, mixedRanges.tablesEnd);
        const t2 = Math.max(mixedRanges.tablesStart, mixedRanges.tablesEnd);
        const m1 = Math.min(mixedRanges.multiplierStart, mixedRanges.multiplierEnd);
        const m2 = Math.max(mixedRanges.multiplierStart, mixedRanges.multiplierEnd);
        return `Tables ${t1}–${t2} · × ${m1}–${m2}`;
      }
      case 'squares': {
        const s1 = Math.min(mixedRanges.squaresStart, mixedRanges.squaresEnd);
        const s2 = Math.max(mixedRanges.squaresStart, mixedRanges.squaresEnd);
        return `${s1}² to ${s2}²`;
      }
      case 'cubes': {
        const c1 = Math.min(mixedRanges.cubesStart, mixedRanges.cubesEnd);
        const c2 = Math.max(mixedRanges.cubesStart, mixedRanges.cubesEnd);
        return `${c1}³ to ${c2}³`;
      }
      case 'powers': {
        const b1 = Math.min(mixedRanges.powersBaseStart, mixedRanges.powersBaseEnd);
        const b2 = Math.max(mixedRanges.powersBaseStart, mixedRanges.powersBaseEnd);
        const e1 = Math.min(mixedRanges.powersExpStart, mixedRanges.powersExpEnd);
        const e2 = Math.max(mixedRanges.powersExpStart, mixedRanges.powersExpEnd);
        const bases = ([2, 3, 5] as const).filter((b) => b >= b1 && b <= b2).join(', ');
        return `Bases ${bases} · Exp ${e1}–${e2}`;
      }
      case 'primes': {
        const p1 = Math.min(mixedRanges.primesStart, mixedRanges.primesEnd);
        const p2 = Math.max(mixedRanges.primesStart, mixedRanges.primesEnd);
        return `Numbers ${p1}–${p2}`;
      }
      case 'fractions': {
        const dir =
          mixedRanges.fractionDirection === 'both'
            ? 'F ↔ %'
            : mixedRanges.fractionDirection === 'frac-to-pct'
            ? 'F → %'
            : '% → F';
        const diff =
          mixedRanges.fractionDifficulty === 'all'
            ? 'All levels'
            : mixedRanges.fractionDifficulty;
        const customCountLabel =
          mixedRanges.selectedFractionKeys !== null
            ? ` · ${mixedRanges.selectedFractionKeys.length} selected`
            : '';
        return `${dir} · ${diff}${customCountLabel}`;
      }
    }
  };

  const matchingFractions =
    mixedRanges.fractionDifficulty === 'all'
      ? FRACTION_CONVERSIONS
      : FRACTION_CONVERSIONS.filter((f) => f.difficulty === mixedRanges.fractionDifficulty);

  const isFractionSelected = (key: string): boolean => {
    if (mixedRanges.selectedFractionKeys === null) return true;
    return mixedRanges.selectedFractionKeys.includes(key);
  };

  const toggleFractionItem = (key: string) => {
    const allKeys = matchingFractions.map((f) => `${f.num}/${f.den}`);
    const current =
      mixedRanges.selectedFractionKeys === null ? allKeys : mixedRanges.selectedFractionKeys;
    const exists = current.includes(key);
    const next = exists ? current.filter((k) => k !== key) : [...current, key];
    if (next.length === 0) return; // keep at least 1 conversion active
    setMixedRanges((prev) => ({
      ...prev,
      selectedFractionKeys: next.length === allKeys.length ? null : next,
    }));
  };

  const handleStart = () => {
    if (selectedCategories.length === 0) return;

    const normalizedRanges: MixedCategoryRanges = {
      ...mixedRanges,
      tablesStart: clampInt(drafts.tablesStart, 1, 30, mixedRanges.tablesStart),
      tablesEnd: clampInt(drafts.tablesEnd, 1, 30, mixedRanges.tablesEnd),
      multiplierStart: clampInt(drafts.multiplierStart, 1, 30, mixedRanges.multiplierStart),
      multiplierEnd: clampInt(drafts.multiplierEnd, 1, 30, mixedRanges.multiplierEnd),
      squaresStart: clampInt(drafts.squaresStart, 1, 50, mixedRanges.squaresStart),
      squaresEnd: clampInt(drafts.squaresEnd, 1, 50, mixedRanges.squaresEnd),
      cubesStart: clampInt(drafts.cubesStart, 1, 30, mixedRanges.cubesStart),
      cubesEnd: clampInt(drafts.cubesEnd, 1, 30, mixedRanges.cubesEnd),
      powersExpStart: clampInt(drafts.powersExpStart, 1, 6, mixedRanges.powersExpStart),
      powersExpEnd: clampInt(drafts.powersExpEnd, 1, 6, mixedRanges.powersExpEnd),
      primesStart: clampInt(drafts.primesStart, 1, 200, mixedRanges.primesStart),
      primesEnd: clampInt(drafts.primesEnd, 1, 200, mixedRanges.primesEnd),
    };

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
      mode: 'mixed',
      categories: selectedCategories,
      questionCount,
      perQuestionTimerSeconds,
      overallTimeLimitSeconds,
      difficulty,
      categoryConfig: DEFAULT_CATEGORY_CONFIG,
      mixedRanges: normalizedRanges,
    });
  };

  const inputClass =
    'w-full h-10 px-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500';

  const segBtn = (active: boolean) =>
    `h-9 px-3 rounded-lg text-xs font-medium border transition whitespace-nowrap shrink-0 cursor-pointer ${
      active
        ? 'border-blue-600 bg-blue-600 text-white'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
    }`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Mixed Workout
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Combine multiple banking exam maths topics and customize number ranges for each selected
          category.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Categories Multi-Select + Per-Category Range Customization */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Select Categories
            </h2>
            <button
              type="button"
              onClick={toggleSelectAll}
              className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              {allSelected ? 'Clear All' : 'Select All'}
            </button>
          </div>

          <div className="space-y-2.5">
            {ALL_CATEGORIES.map((cat) => {
              const checked = selectedCategories.includes(cat);
              const meta = CATEGORY_META[cat];
              const isExpanded = checked && expandedCategory === cat;

              return (
                <div
                  key={cat}
                  className={`rounded-xl border transition ${
                    checked
                      ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/25'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <label className="flex items-center justify-between gap-3 p-3.5 cursor-pointer select-none">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <CategoryIcon category={cat} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {meta.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums truncate">
                          {checked ? getActiveRangeSummary(cat) : meta.rangeLabel}
                        </p>
                      </div>
                    </div>

                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCategory(cat)}
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                        checked
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900'
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </label>

                  {/* Customize Range Trigger Bar (only shown when category is selected) */}
                  {checked && (
                    <div className="px-3.5 pb-3 pt-0 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedCategory(isExpanded ? null : cat)}
                        className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        <span>{isExpanded ? 'Hide Range' : 'Customize Range'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}

                  {/* Expanded Range Controls */}
                  {isExpanded && (
                    <div className="px-3.5 pb-4 pt-3 border-t border-blue-200/70 dark:border-slate-800 space-y-3 bg-white/80 dark:bg-slate-900/70 rounded-b-xl">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Custom Range
                        </span>
                        <button
                          type="button"
                          onClick={() => resetCategoryRange(cat)}
                          className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white inline-flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Reset default</span>
                        </button>
                      </div>

                      {cat === 'tables' && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="mixed-tables-start"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Starting table (1–30)
                              </label>
                              <input
                                id="mixed-tables-start"
                                type="number"
                                min={1}
                                max={30}
                                value={drafts.tablesStart}
                                onChange={(e) =>
                                  updateNumericDraft('tablesStart', e.target.value, 1, 30)
                                }
                                onBlur={() =>
                                  commitNumericDraft('tablesStart', 1, 30, mixedRanges.tablesStart)
                                }
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="mixed-tables-end"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Ending table (1–30)
                              </label>
                              <input
                                id="mixed-tables-end"
                                type="number"
                                min={1}
                                max={30}
                                value={drafts.tablesEnd}
                                onChange={(e) =>
                                  updateNumericDraft('tablesEnd', e.target.value, 1, 30)
                                }
                                onBlur={() =>
                                  commitNumericDraft('tablesEnd', 1, 30, mixedRanges.tablesEnd)
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="mixed-mult-start"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Multiplier from (1–30)
                              </label>
                              <input
                                id="mixed-mult-start"
                                type="number"
                                min={1}
                                max={30}
                                value={drafts.multiplierStart}
                                onChange={(e) =>
                                  updateNumericDraft('multiplierStart', e.target.value, 1, 30)
                                }
                                onBlur={() =>
                                  commitNumericDraft(
                                    'multiplierStart',
                                    1,
                                    30,
                                    mixedRanges.multiplierStart
                                  )
                                }
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="mixed-mult-end"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Multiplier to (1–30)
                              </label>
                              <input
                                id="mixed-mult-end"
                                type="number"
                                min={1}
                                max={30}
                                value={drafts.multiplierEnd}
                                onChange={(e) =>
                                  updateNumericDraft('multiplierEnd', e.target.value, 1, 30)
                                }
                                onBlur={() =>
                                  commitNumericDraft(
                                    'multiplierEnd',
                                    1,
                                    30,
                                    mixedRanges.multiplierEnd
                                  )
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {cat === 'squares' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="mixed-squares-start"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Starting number (1–50)
                            </label>
                            <input
                              id="mixed-squares-start"
                              type="number"
                              min={1}
                              max={50}
                              value={drafts.squaresStart}
                              onChange={(e) =>
                                updateNumericDraft('squaresStart', e.target.value, 1, 50)
                              }
                              onBlur={() =>
                                commitNumericDraft('squaresStart', 1, 50, mixedRanges.squaresStart)
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="mixed-squares-end"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Ending number (1–50)
                            </label>
                            <input
                              id="mixed-squares-end"
                              type="number"
                              min={1}
                              max={50}
                              value={drafts.squaresEnd}
                              onChange={(e) =>
                                updateNumericDraft('squaresEnd', e.target.value, 1, 50)
                              }
                              onBlur={() =>
                                commitNumericDraft('squaresEnd', 1, 50, mixedRanges.squaresEnd)
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      )}

                      {cat === 'cubes' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="mixed-cubes-start"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Starting number (1–30)
                            </label>
                            <input
                              id="mixed-cubes-start"
                              type="number"
                              min={1}
                              max={30}
                              value={drafts.cubesStart}
                              onChange={(e) =>
                                updateNumericDraft('cubesStart', e.target.value, 1, 30)
                              }
                              onBlur={() =>
                                commitNumericDraft('cubesStart', 1, 30, mixedRanges.cubesStart)
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="mixed-cubes-end"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Ending number (1–30)
                            </label>
                            <input
                              id="mixed-cubes-end"
                              type="number"
                              min={1}
                              max={30}
                              value={drafts.cubesEnd}
                              onChange={(e) =>
                                updateNumericDraft('cubesEnd', e.target.value, 1, 30)
                              }
                              onBlur={() =>
                                commitNumericDraft('cubesEnd', 1, 30, mixedRanges.cubesEnd)
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      )}

                      {cat === 'powers' && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="mixed-powers-base-start"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Starting base
                              </label>
                              <select
                                id="mixed-powers-base-start"
                                value={mixedRanges.powersBaseStart}
                                onChange={(e) =>
                                  setMixedRanges((prev) => ({
                                    ...prev,
                                    powersBaseStart: Number(e.target.value) as 2 | 3 | 5,
                                  }))
                                }
                                className={inputClass}
                              >
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={5}>5</option>
                              </select>
                            </div>
                            <div>
                              <label
                                htmlFor="mixed-powers-base-end"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Ending base
                              </label>
                              <select
                                id="mixed-powers-base-end"
                                value={mixedRanges.powersBaseEnd}
                                onChange={(e) =>
                                  setMixedRanges((prev) => ({
                                    ...prev,
                                    powersBaseEnd: Number(e.target.value) as 2 | 3 | 5,
                                  }))
                                }
                                className={inputClass}
                              >
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={5}>5</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="mixed-powers-exp-start"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Starting exponent (1–6)
                              </label>
                              <input
                                id="mixed-powers-exp-start"
                                type="number"
                                min={1}
                                max={6}
                                value={drafts.powersExpStart}
                                onChange={(e) =>
                                  updateNumericDraft('powersExpStart', e.target.value, 1, 6)
                                }
                                onBlur={() =>
                                  commitNumericDraft(
                                    'powersExpStart',
                                    1,
                                    6,
                                    mixedRanges.powersExpStart
                                  )
                                }
                                className={inputClass}
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="mixed-powers-exp-end"
                                className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                              >
                                Ending exponent (1–6)
                              </label>
                              <input
                                id="mixed-powers-exp-end"
                                type="number"
                                min={1}
                                max={6}
                                value={drafts.powersExpEnd}
                                onChange={(e) =>
                                  updateNumericDraft('powersExpEnd', e.target.value, 1, 6)
                                }
                                onBlur={() =>
                                  commitNumericDraft('powersExpEnd', 1, 6, mixedRanges.powersExpEnd)
                                }
                                className={inputClass}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {cat === 'primes' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label
                              htmlFor="mixed-primes-start"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Starting number (1–200)
                            </label>
                            <input
                              id="mixed-primes-start"
                              type="number"
                              min={1}
                              max={200}
                              value={drafts.primesStart}
                              onChange={(e) =>
                                updateNumericDraft('primesStart', e.target.value, 1, 200)
                              }
                              onBlur={() =>
                                commitNumericDraft('primesStart', 1, 200, mixedRanges.primesStart)
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="mixed-primes-end"
                              className="block text-xs text-slate-600 dark:text-slate-400 mb-1"
                            >
                              Ending number (1–200)
                            </label>
                            <input
                              id="mixed-primes-end"
                              type="number"
                              min={1}
                              max={200}
                              value={drafts.primesEnd}
                              onChange={(e) =>
                                updateNumericDraft('primesEnd', e.target.value, 1, 200)
                              }
                              onBlur={() =>
                                commitNumericDraft('primesEnd', 1, 200, mixedRanges.primesEnd)
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>
                      )}

                      {cat === 'fractions' && (
                        <div className="space-y-3">
                          <div>
                            <span className="block text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                              Conversion Direction
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {(
                                [
                                  { id: 'both', label: 'Both' },
                                  { id: 'frac-to-pct', label: 'Fraction → %' },
                                  { id: 'pct-to-frac', label: '% → Fraction' },
                                ] as { id: FractionDirection; label: string }[]
                              ).map((opt) => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    setMixedRanges((prev) => ({
                                      ...prev,
                                      fractionDirection: opt.id,
                                    }))
                                  }
                                  className={segBtn(mixedRanges.fractionDirection === opt.id)}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="block text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                              Fraction–Percentage Difficulty
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {(['all', 'easy', 'medium', 'hard'] as const).map((lvl) => (
                                <button
                                  key={lvl}
                                  type="button"
                                  onClick={() =>
                                    setMixedRanges((prev) => ({
                                      ...prev,
                                      fractionDifficulty: lvl,
                                      selectedFractionKeys: null,
                                    }))
                                  }
                                  className={`${segBtn(
                                    mixedRanges.fractionDifficulty === lvl
                                  )} capitalize`}
                                >
                                  {lvl}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() => setShowFractionValues((s) => !s)}
                              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>
                                {showFractionValues
                                  ? 'Hide fraction/percentage list'
                                  : `Customize values (${
                                      mixedRanges.selectedFractionKeys === null
                                        ? matchingFractions.length
                                        : mixedRanges.selectedFractionKeys.length
                                    }/${matchingFractions.length})`}
                              </span>
                              {showFractionValues ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>

                            {showFractionValues && (
                              <div className="mt-2 space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-slate-500 dark:text-slate-400">
                                    Tap values to include:
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMixedRanges((prev) => ({
                                        ...prev,
                                        selectedFractionKeys: null,
                                      }))
                                    }
                                    className="text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer"
                                  >
                                    Select all
                                  </button>
                                </div>
                                <div className="max-h-44 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-1.5 pr-1">
                                  {matchingFractions.map((item) => {
                                    const key = `${item.num}/${item.den}`;
                                    const active = isFractionSelected(key);
                                    return (
                                      <button
                                        key={key}
                                        type="button"
                                        onClick={() => toggleFractionItem(key)}
                                        className={`h-8 px-2 rounded-lg border text-xs font-mono tabular-nums flex items-center justify-between transition cursor-pointer ${
                                          active
                                            ? 'border-blue-600 bg-blue-600 text-white'
                                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400'
                                        }`}
                                      >
                                        <span>{key}</span>
                                        <span className="opacity-90">{item.pctDisplay}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {selectedCategories.length === 0 && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
              Select at least one category to start a Mixed Workout.
            </p>
          )}
        </div>

        {/* Workout Configuration */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Workout Settings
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
            disabled={selectedCategories.length === 0}
            onClick={handleStart}
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Mixed Workout</span>
          </button>
        </div>
      </div>
    </div>
  );
};
