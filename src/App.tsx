import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Home,
  Layers,
  Settings,
} from 'lucide-react';
import {
  AppSettings,
  CategoryId,
  ProgressData,
  WorkoutConfig,
  WorkoutQuestion,
  WorkoutSessionResult,
} from './types';
import {
  DEFAULT_CATEGORY_CONFIG,
  generateWorkoutQuestions,
} from './utils/mathEngine';
import {
  clearProgress,
  loadProgress,
  loadSettings,
  recordWorkoutResult,
  resolveTimerSeconds,
  saveSettings,
} from './utils/storage';
import { HomeDashboard } from './components/HomeDashboard';
import { MixedWorkoutSection } from './components/MixedWorkoutSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PracticeSection } from './components/PracticeSection';
import { ProgressSection } from './components/ProgressSection';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SettingsSection } from './components/SettingsSection';
import { WorkoutResults } from './components/WorkoutResults';
import { WorkoutSession } from './components/WorkoutSession';

type MainSection = 'home' | 'practice' | 'mixed' | 'progress' | 'settings';

interface ActiveWorkoutState {
  sessionKey: number;
  config: WorkoutConfig;
  questions: WorkoutQuestion[];
}

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [progress, setProgress] = useState<ProgressData>(() => loadProgress());

  const [section, setSection] = useState<MainSection>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('tables');

  const [activeWorkout, setActiveWorkout] = useState<ActiveWorkoutState | null>(null);
  const [lastResult, setLastResult] = useState<WorkoutSessionResult | null>(null);
  const [lastConfig, setLastConfig] = useState<WorkoutConfig | null>(null);

  // Sync theme class with document root
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleUpdateSettings = useCallback((next: AppSettings) => {
    setSettings(next);
    saveSettings(next);
  }, []);

  const handleStartWorkout = useCallback((config: WorkoutConfig) => {
    const questions = generateWorkoutQuestions(config);
    setLastResult(null);
    setLastConfig(config);
    setActiveWorkout({
      sessionKey: Date.now(),
      config,
      questions,
    });
  }, []);

  const handleStartQuickWorkout = useCallback(() => {
    const config: WorkoutConfig = {
      mode: 'quick',
      categories: settings.quickWorkoutCategories,
      questionCount: settings.defaultQuestionCount,
      perQuestionTimerSeconds: resolveTimerSeconds(settings),
      overallTimeLimitSeconds: settings.defaultOverallLimitMinutes
        ? settings.defaultOverallLimitMinutes * 60
        : null,
      difficulty: settings.defaultDifficulty,
      categoryConfig: DEFAULT_CATEGORY_CONFIG,
    };
    handleStartWorkout(config);
  }, [settings, handleStartWorkout]);

  const handleCompleteWorkout = useCallback((result: WorkoutSessionResult) => {
    setProgress((prev) => recordWorkoutResult(prev, result));
    setActiveWorkout(null);
    setLastResult(result);
  }, []);

  const handleExitWorkout = useCallback(() => {
    setActiveWorkout(null);
  }, []);

  const handlePracticeAgain = useCallback(() => {
    if (lastConfig) {
      handleStartWorkout(lastConfig);
    }
  }, [lastConfig, handleStartWorkout]);

  const handleBackHome = useCallback(() => {
    setLastResult(null);
    setActiveWorkout(null);
    setSection('home');
  }, []);

  const handleOpenCategory = useCallback((cat: CategoryId) => {
    setSelectedCategory(cat);
    setLastResult(null);
    setActiveWorkout(null);
    setSection('practice');
  }, []);

  const handleNavigate = useCallback((next: MainSection) => {
    setLastResult(null);
    setActiveWorkout(null);
    setSection(next);
  }, []);

  const handleResetProgress = useCallback(() => {
    const cleared = clearProgress();
    setProgress(cleared);
  }, []);

  const isInWorkoutOrResults = activeWorkout !== null || lastResult !== null;

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (!activeWorkout) handleNavigate('home');
            }}
            className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            MATHFIT
          </button>

          {/* Zone 2: Desktop Primary Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {[
              { id: 'home' as const, label: 'Home' },
              { id: 'practice' as const, label: 'Practice' },
              { id: 'mixed' as const, label: 'Mixed Workout' },
              { id: 'progress' as const, label: 'Progress' },
            ].map((item) => {
              const active = !isInWorkoutOrResults && section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition cursor-pointer ${
                    active
                      ? 'border-blue-600 text-slate-900 dark:text-white font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Settings Icon Action (plus mobile compact install trigger if eligible) */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="md:hidden">
              <PWAInstallButton compact />
            </div>
            <button
              type="button"
              onClick={() => handleNavigate('settings')}
              aria-label="Settings"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition cursor-pointer ${
                !isInWorkoutOrResults && section === 'settings'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${!activeWorkout ? 'pb-20 md:pb-8' : ''}`}>
        {activeWorkout ? (
          <WorkoutSession
            key={activeWorkout.sessionKey}
            config={activeWorkout.config}
            questions={activeWorkout.questions}
            onComplete={handleCompleteWorkout}
            onExit={handleExitWorkout}
          />
        ) : lastResult ? (
          <WorkoutResults
            result={lastResult}
            onPracticeAgain={handlePracticeAgain}
            onBackHome={handleBackHome}
          />
        ) : section === 'home' ? (
          <HomeDashboard
            progress={progress}
            onStartQuickWorkout={handleStartQuickWorkout}
            onCreateCustomWorkout={() => handleNavigate('mixed')}
            onOpenCategory={handleOpenCategory}
          />
        ) : section === 'practice' ? (
          <PracticeSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            settings={settings}
            onStartWorkout={handleStartWorkout}
          />
        ) : section === 'mixed' ? (
          <MixedWorkoutSection
            settings={settings}
            onStartWorkout={handleStartWorkout}
          />
        ) : section === 'progress' ? (
          <ProgressSection progress={progress} />
        ) : (
          <SettingsSection
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (Hidden during active workout to maximize keypad space) */}
      {!activeWorkout && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md pb-safe"
        >
          <div className="grid grid-cols-4 items-center h-16">
            {[
              { id: 'home' as const, label: 'Home', Icon: Home },
              { id: 'practice' as const, label: 'Practice', Icon: BookOpen },
              { id: 'mixed' as const, label: 'Mixed', Icon: Layers },
              { id: 'progress' as const, label: 'Progress', Icon: BarChart3 },
            ].map(({ id, label, Icon }) => {
              const active = !lastResult && section === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavigate(id)}
                  className={`h-full flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                    active
                      ? 'text-blue-600 dark:text-blue-400 font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[11px] leading-none">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <OfflineIndicator />
    </div>
  );
}
