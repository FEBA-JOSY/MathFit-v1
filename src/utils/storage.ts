import { AppSettings, ProgressData, WorkoutSessionResult } from '../types';
import { ALL_CATEGORIES } from './mathEngine';

const SETTINGS_KEY = 'mathfit_settings_v1';
const PROGRESS_KEY = 'mathfit_progress_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  defaultQuestionCount: 20,
  defaultTimerPreset: 'none',
  defaultCustomTimerSeconds: 10,
  defaultOverallLimitMinutes: null,
  defaultDifficulty: 'medium',
  quickWorkoutCategories: [...ALL_CATEGORIES],
};

export const DEFAULT_PROGRESS: ProgressData = {
  currentStreak: 0,
  longestStreak: 0,
  lastPracticeDate: null,
  history: [],
};

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateString(today: Date = new Date()): string {
  const d = new Date(today);
  d.setDate(d.getDate() - 1);
  return getLocalDateString(d);
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      quickWorkoutCategories:
        Array.isArray(parsed.quickWorkoutCategories) && parsed.quickWorkoutCategories.length > 0
          ? parsed.quickWorkoutCategories
          : [...ALL_CATEGORIES],
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getEffectiveStreak(progress: ProgressData): number {
  if (!progress.lastPracticeDate || progress.currentStreak === 0) return 0;
  const today = getLocalDateString();
  const yesterday = getYesterdayDateString();
  if (progress.lastPracticeDate === today || progress.lastPracticeDate === yesterday) {
    return progress.currentStreak;
  }
  return 0;
}

export function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    const merged: ProgressData = {
      currentStreak: parsed.currentStreak ?? 0,
      longestStreak: parsed.longestStreak ?? 0,
      lastPracticeDate: parsed.lastPracticeDate ?? null,
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
    return {
      ...merged,
      currentStreak: getEffectiveStreak(merged),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function recordWorkoutResult(
  prev: ProgressData,
  session: WorkoutSessionResult
): ProgressData {
  const today = session.localDate;
  const yesterday = getYesterdayDateString();

  let newStreak = getEffectiveStreak(prev);
  if (prev.lastPracticeDate === today) {
    newStreak = Math.max(1, newStreak);
  } else if (prev.lastPracticeDate === yesterday) {
    newStreak = newStreak + 1;
  } else {
    newStreak = 1;
  }

  const newLongest = Math.max(prev.longestStreak, newStreak);
  const updated: ProgressData = {
    currentStreak: newStreak,
    longestStreak: newLongest,
    lastPracticeDate: today,
    history: [session, ...prev.history].slice(0, 200),
  };

  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota issues
  }
  return updated;
}

export function clearProgress(): ProgressData {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(DEFAULT_PROGRESS));
  } catch {
    // Ignore
  }
  return DEFAULT_PROGRESS;
}

export function resolveTimerSeconds(settings: AppSettings): number | null {
  if (settings.defaultTimerPreset === 'none') return null;
  if (settings.defaultTimerPreset === 'custom') {
    return Math.max(3, Math.min(180, settings.defaultCustomTimerSeconds || 10));
  }
  return Number(settings.defaultTimerPreset);
}

export function formatDuration(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

export function formatCompactClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
