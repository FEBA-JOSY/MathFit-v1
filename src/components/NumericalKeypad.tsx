import React from 'react';
import { Check, Delete } from 'lucide-react';
import { AnswerInputType } from '../types';

interface NumericalKeypadProps {
  inputType: AnswerInputType;
  value: string;
  disabled?: boolean;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onSubmit: () => void;
  onPrimeChoice?: (choice: 'prime' | 'not-prime') => void;
}

export const NumericalKeypad: React.FC<NumericalKeypadProps> = ({
  inputType,
  value,
  disabled = false,
  onDigit,
  onBackspace,
  onClear,
  onSubmit,
  onPrimeChoice,
}) => {
  if (inputType === 'prime-bool') {
    return (
      <div className="w-full max-w-md mx-auto space-y-3 select-none">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={disabled}
            onClick={() => onPrimeChoice?.('prime')}
            className="h-16 sm:h-[68px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-400 dark:hover:border-blue-500 text-slate-900 dark:text-white font-semibold text-lg transition active:scale-[0.97] touch-manipulation disabled:opacity-50 cursor-pointer"
          >
            Prime
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onPrimeChoice?.('not-prime')}
            className="h-16 sm:h-[68px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-400 dark:hover:border-blue-500 text-slate-900 dark:text-white font-semibold text-lg transition active:scale-[0.97] touch-manipulation disabled:opacity-50 cursor-pointer"
          >
            Not Prime
          </button>
        </div>
        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          Keyboard shortcut: P for Prime · N for Not Prime
        </p>
      </div>
    );
  }

  const keyBaseClass =
    'h-13 sm:h-14 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/80 active:bg-slate-100 dark:active:bg-slate-700 active:scale-[0.97] font-mono tabular-nums text-xl font-semibold flex items-center justify-center transition duration-100 touch-manipulation select-none disabled:opacity-50 cursor-pointer';

  const utilityKeyClass =
    'h-13 sm:h-14 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:bg-slate-200/80 dark:hover:bg-slate-700 active:scale-[0.97] text-sm font-semibold flex items-center justify-center transition duration-100 touch-manipulation select-none disabled:opacity-50 cursor-pointer';

  const extraSymbol =
    inputType === 'decimal' ? '.' : inputType === 'fraction' ? '/' : null;

  return (
    <div className="w-full max-w-sm mx-auto space-y-2.5 select-none">
      {/* Digits 1-9 */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={disabled}
            onClick={() => onDigit(digit)}
            className={keyBaseClass}
          >
            {digit}
          </button>
        ))}
      </div>

      {/* Bottom utility row: Clear, 0, [optional . or /], Backspace */}
      <div
        className={`grid gap-2 sm:gap-2.5 ${
          extraSymbol ? 'grid-cols-4' : 'grid-cols-3'
        }`}
      >
        <button
          type="button"
          disabled={disabled}
          onClick={onClear}
          className={utilityKeyClass}
        >
          Clear
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => onDigit('0')}
          className={keyBaseClass}
        >
          0
        </button>

        {extraSymbol && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => onDigit(extraSymbol)}
            aria-label={extraSymbol === '.' ? 'Decimal point' : 'Fraction slash'}
            className={keyBaseClass}
          >
            {extraSymbol}
          </button>
        )}

        <button
          type="button"
          disabled={disabled}
          onClick={onBackspace}
          aria-label="Backspace"
          className={utilityKeyClass}
        >
          <Delete className="w-5 h-5" />
        </button>
      </div>

      {/* Submit button */}
      <button
        type="button"
        disabled={disabled || value.trim().length === 0}
        onClick={onSubmit}
        className="w-full h-13 sm:h-14 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 text-white font-semibold text-base tracking-wide flex items-center justify-center gap-2 transition duration-150 active:scale-[0.98] touch-manipulation cursor-pointer disabled:cursor-not-allowed"
      >
        <Check className="w-5 h-5" />
        <span>SUBMIT</span>
      </button>
    </div>
  );
};
