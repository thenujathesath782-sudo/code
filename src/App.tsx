import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LessonsView } from './components/LessonsView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { SimulatorView } from './components/SimulatorView';
import { CalculatorsView } from './components/CalculatorsView';
import { GlossaryView } from './components/GlossaryView';
import { ALL_LESSONS, getLessonById } from './data/curriculum';
import {
  DEFAULT_DEMO_ACCOUNT,
  DEFAULT_PROGRESS,
  loadDemoAccount,
  loadProgress,
  loadTheme,
  saveDemoAccount,
  saveProgress,
  saveTheme,
} from './lib/storage';
import { AppView, DemoAccountState, ProgressState, ThemeMode } from './types';

export function App() {
  const [view, setView] = useState<AppView>('home');
  const [activeLessonId, setActiveLessonId] = useState<string>(ALL_LESSONS[0].id);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [demoAccount, setDemoAccount] = useState<DemoAccountState>(() => loadDemoAccount());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveDemoAccount(demoAccount);
  }, [demoAccount]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setProgress((prev) => ({ ...prev, lastLessonId: lessonId }));
    setView('lesson');
  };

  const handleStartLearning = () => {
    const target =
      progress.lastLessonId && getLessonById(progress.lastLessonId)
        ? progress.lastLessonId
        : ALL_LESSONS[0].id;
    openLesson(target);
  };

  const handleToggleComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  };

  const handleRecordQuizScore = (lessonId: string, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: { ...prev.quizScores, [lessonId]: correct ? 1 : 0 },
    }));
  };

  const currentLesson = getLessonById(activeLessonId) ?? ALL_LESSONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#090F1D] dark:text-slate-100 transition-colors">
      <Header
        activeView={view}
        onNavigate={navigate}
        onStartLearning={handleStartLearning}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onStartLearning={handleStartLearning}
            onOpenLessons={() => navigate('lessons')}
            onOpenSimulator={() => navigate('simulator')}
            onOpenCalculators={() => navigate('calculators')}
            onOpenGlossary={() => navigate('glossary')}
          />
        )}

        {view === 'lessons' && (
          <LessonsView progress={progress} onSelectLesson={openLesson} />
        )}

        {view === 'lesson' && (
          <LessonWorkspace
            lesson={currentLesson}
            isCompleted={progress.completedLessons.includes(currentLesson.id)}
            onBack={() => navigate('lessons')}
            onSelectLesson={openLesson}
            onToggleComplete={handleToggleComplete}
            onRecordQuizScore={handleRecordQuizScore}
            onGoSimulator={() => navigate('simulator')}
          />
        )}

        {view === 'simulator' && (
          <SimulatorView
            account={demoAccount}
            onUpdateAccount={setDemoAccount}
            onResetAccount={() => setDemoAccount(DEFAULT_DEMO_ACCOUNT)}
          />
        )}

        {view === 'calculators' && <CalculatorsView />}

        {view === 'glossary' && (
          <GlossaryView
            progress={progress}
            demoAccount={demoAccount}
            onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
          />
        )}
      </main>

      {/* Clean footer with theme switch */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="text-center sm:text-left">
            <span className="font-display font-semibold text-slate-800 dark:text-slate-200">TradeSinhalen</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>© 2026 තෙනුජ තෙසත් ඒකනායක පොල්කොටුවේ වලව්වේ</span>
          </div>

          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
