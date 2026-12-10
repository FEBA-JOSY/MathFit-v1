import React, { useState } from 'react';
import { CategoryId } from '../types';
import {
  FRACTION_CONVERSIONS,
  isPrime,
  PRIMES_UP_TO_200,
} from '../utils/mathEngine';

interface LearnModeViewProps {
  category: CategoryId;
}

export const LearnModeView: React.FC<LearnModeViewProps> = ({ category }) => {
  const [selectedTable, setSelectedTable] = useState<number | 'all'>(12);
  const [tableMaxMultiplier, setTableMaxMultiplier] = useState<10 | 20>(10);

  if (category === 'tables') {
    const tablesToShow =
      selectedTable === 'all'
        ? Array.from({ length: 30 }, (_, i) => i + 1)
        : [selectedTable];

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="learn-table-select" className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Table:
            </label>
            <select
              id="learn-table-select"
              value={selectedTable}
              onChange={(e) =>
                setSelectedTable(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium"
            >
              <option value="all">All Tables (1–30)</option>
              {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  Table of {n}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1">
            {([10, 20] as const).map((maxM) => (
              <button
                key={maxM}
                type="button"
                onClick={() => setTableMaxMultiplier(maxM)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                  tableMaxMultiplier === maxM
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                × 1 to {maxM}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-4 ${
            selectedTable === 'all'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 max-w-md'
          }`}
        >
          {tablesToShow.map((t) => (
            <div
              key={t}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-800">
                Table of {t}
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono tabular-nums text-sm">
                {Array.from({ length: tableMaxMultiplier }, (_, i) => i + 1).map((m) => (
                  <div
                    key={m}
                    className="flex items-center justify-between text-slate-700 dark:text-slate-300"
                  >
                    <span>
                      {t} × {m}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">{t * m}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'squares') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Squares from 1 to 50
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 font-mono tabular-nums">
          {Array.from({ length: 50 }, (_, i) => i + 1).map((n) => (
            <div
              key={n}
              className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            >
              <span className="text-slate-600 dark:text-slate-400">{n}²</span>
              <span className="font-semibold text-slate-900 dark:text-white">{n * n}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'cubes') {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          Cubes from 1 to 30
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 font-mono tabular-nums">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
            <div
              key={n}
              className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            >
              <span className="text-slate-600 dark:text-slate-400">{n}³</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {(n * n * n).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'powers') {
    const SUP = ['¹', '²', '³', '⁴', '⁵', '⁶'];
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {([2, 3, 5] as const).map((base) => (
          <div
            key={base}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white pb-2.5 border-b border-slate-100 dark:border-slate-800">
              Powers of {base}
            </h3>
            <div className="mt-3 space-y-2 font-mono tabular-nums">
              {[1, 2, 3, 4, 5, 6].map((exp) => (
                <div
                  key={exp}
                  className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm"
                >
                  <span className="text-slate-600 dark:text-slate-400">
                    {base}
                    {SUP[exp - 1]}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {Math.pow(base, exp).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (category === 'primes') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              All {PRIMES_UP_TO_200.length} Prime Numbers up to 200
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Rule: 1 is neither prime nor composite
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 font-mono tabular-nums">
            {PRIMES_UP_TO_200.map((p) => (
              <span
                key={p}
                className="w-11 h-9 rounded-lg border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-sm font-semibold flex items-center justify-center"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
            1 to 200 Number Grid (Primes Highlighted)
          </h3>
          <div className="grid grid-cols-10 gap-1 sm:gap-1.5 font-mono tabular-nums text-xs">
            {Array.from({ length: 200 }, (_, i) => i + 1).map((n) => {
              const p = isPrime(n);
              return (
                <div
                  key={n}
                  className={`h-8 rounded-md flex items-center justify-center font-medium ${
                    p
                      ? 'bg-blue-600 text-white font-semibold'
                      : n === 1
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-500'
                  }`}
                >
                  {n}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Fractions Learn Mode
  return (
    <div className="space-y-4">
      {(['easy', 'medium', 'hard'] as const).map((lvl) => {
        const items = FRACTION_CONVERSIONS.filter((f) => f.difficulty === lvl);
        return (
          <div
            key={lvl}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white capitalize mb-3">
              {lvl} Conversions
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 font-mono tabular-nums">
              {items.map((item) => (
                <div
                  key={`${item.num}/${item.den}`}
                  className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {item.num}/{item.den}
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    {item.altPctLabel ? `${item.altPctLabel}` : item.pctDisplay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
