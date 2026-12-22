import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { COURSES, getCourseById } from './data/courses';
import { AppView, Lesson, RunnerType, SavedSnippet, UserProgress } from './types';
import { bumpStreak, createDefaultProgress, loadProgress, saveProgress } from './lib/storage';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { CoursesView } from './components/CoursesView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { PlaygroundView } from './components/PlaygroundView';
import { ProgressView } from './components/ProgressView';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>('home');
  const [activeCourseId, setActiveCourseId] = useState<string>(COURSES[0].id);
  const [activeLessonId, setActiveLessonId] = useState<string>(COURSES[0].lessons[0].id);

  // Sync Tailwind dark class with user theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [progress.theme]);

  // Persist progress changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (courseId: string, lessonId: string) => {
    setActiveCourseId(courseId);
    setActiveLessonId(lessonId);
    setView('lesson');
    setProgress((prev) => ({
      ...prev,
      lastVisited: { courseId, lessonId },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCourse = (courseId: string) => {
    const course = getCourseById(courseId);
    if (!course) return;
    const firstIncomplete = course.lessons.find((l) => !progress.completedLessons.includes(l.id));
    const targetLesson = firstIncomplete || course.lessons[0];
    openLesson(course.id, targetLesson.id);
  };

  const handleStartLearning = () => {
    if (progress.lastVisited) {
      const lastCourse = getCourseById(progress.lastVisited.courseId);
      const lastLesson = lastCourse?.lessons.find((l) => l.id === progress.lastVisited?.lessonId);
      if (lastCourse && lastLesson) {
        openLesson(lastCourse.id, lastLesson.id);
        return;
      }
    }
    openCourse(COURSES[0].id);
  };

  const handleToggleComplete = (lesson: Lesson) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lesson.id);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lesson.id)
        : [...prev.completedLessons, lesson.id];
      const xp = exists ? Math.max(0, prev.xp - lesson.xpReward) : prev.xp + lesson.xpReward;
      const streak = exists
        ? { streakDays: prev.streakDays, lastActiveDate: prev.lastActiveDate }
        : bumpStreak(prev);
      return {
        ...prev,
        completedLessons,
        xp,
        ...streak,
      };
    });
  };

  const handleSolveQuiz = (lesson: Lesson) => {
    setProgress((prev) => {
      if (prev.solvedQuizzes.includes(lesson.id)) return prev;
      return {
        ...prev,
        solvedQuizzes: [...prev.solvedQuizzes, lesson.id],
        xp: prev.xp + 10,
        ...bumpStreak(prev),
      };
    });
  };

  const handleToggleBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessons.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessons: exists
          ? prev.bookmarkedLessons.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId],
      };
    });
  };

  const handleUpdateNote = (lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [lessonId]: note,
      },
    }));
  };

  const handleSaveSnippet = (runner: RunnerType, title: string, code: string) => {
    const newSnippet: SavedSnippet = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      runner,
      code,
      updatedAt: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      snippets: [newSnippet, ...prev.snippets],
    }));
  };

  const handleDeleteSnippet = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      snippets: prev.snippets.filter((s) => s.id !== id),
    }));
  };

  const handleResetProgress = () => {
    setProgress((prev) => ({
      ...createDefaultProgress(),
      theme: prev.theme,
    }));
  };

  const toggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const activeCourse = getCourseById(activeCourseId) || COURSES[0];
  const activeLesson = activeCourse.lessons.find((l) => l.id === activeLessonId) || activeCourse.lessons[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1220] dark:text-slate-100 transition-colors duration-150">
      <Header
        activeView={view}
        onNavigate={navigate}
        onStartLearning={handleStartLearning}
        hasProgress={progress.completedLessons.length > 0 || Boolean(progress.lastVisited)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onOpenCourse={openCourse}
            onNavigate={navigate}
            onStartLearning={handleStartLearning}
          />
        )}

        {view === 'courses' && <CoursesView progress={progress} onOpenCourse={openCourse} />}

        {view === 'lesson' && (
          <LessonWorkspace
            course={activeCourse}
            lesson={activeLesson}
            progress={progress}
            onBackToCourses={() => navigate('courses')}
            onSelectLesson={(lessonId) => openLesson(activeCourse.id, lessonId)}
            onToggleComplete={handleToggleComplete}
            onSolveQuiz={handleSolveQuiz}
            onToggleBookmark={handleToggleBookmark}
            onUpdateNote={handleUpdateNote}
            onSaveSnippet={(title, code) => handleSaveSnippet(activeCourse.runner, title, code)}
          />
        )}

        {view === 'playground' && (
          <PlaygroundView
            snippets={progress.snippets}
            onSaveSnippet={handleSaveSnippet}
            onDeleteSnippet={handleDeleteSnippet}
          />
        )}

        {view === 'progress' && (
          <ProgressView
            progress={progress}
            onOpenLesson={openLesson}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#090F1B]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-800 dark:text-slate-200">CodeSinhalen</span>
            <span aria-hidden="true">·</span>
            <span>සිංහලෙන් Programming ඉගෙන ගන්න</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('courses')}
              className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
            >
              පාඨමාලා
            </button>
            <button
              type="button"
              onClick={() => navigate('playground')}
              className="hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
            >
              Playground
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              aria-label={progress.theme === 'dark' ? 'ආලෝකමත් තේමාවට මාරු වන්න' : 'අඳුරු තේමාවට මාරු වන්න'}
            >
              {progress.theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
