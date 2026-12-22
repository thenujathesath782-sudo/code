import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Lightbulb,
  List,
  NotebookPen,
  XCircle,
} from 'lucide-react';
import { Course, Lesson, UserProgress } from '../types';
import { CodePlayground } from './CodePlayground';

interface LessonWorkspaceProps {
  course: Course;
  lesson: Lesson;
  progress: UserProgress;
  onBackToCourses: () => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lesson: Lesson) => void;
  onSolveQuiz: (lesson: Lesson) => void;
  onToggleBookmark: (lessonId: string) => void;
  onUpdateNote: (lessonId: string, note: string) => void;
  onSaveSnippet: (title: string, code: string) => void;
}

export function LessonWorkspace({
  course,
  lesson,
  progress,
  onBackToCourses,
  onSelectLesson,
  onToggleComplete,
  onSolveQuiz,
  onToggleBookmark,
  onUpdateNote,
  onSaveSnippet,
}: LessonWorkspaceProps) {
  const [editorCode, setEditorCode] = useState(lesson.starterCode);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const lessonIdx = course.lessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIdx > 0 ? course.lessons[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < course.lessons.length - 1 ? course.lessons[lessonIdx + 1] : null;

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const isQuizAlreadySolved = progress.solvedQuizzes.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessons.includes(lesson.id);
  const noteValue = progress.notes[lesson.id] || '';

  useEffect(() => {
    setEditorCode(lesson.starterCode);
    setSelectedOption(null);
    setShowSolution(false);
  }, [lesson.id, lesson.starterCode]);

  const handleOptionClick = (idx: number) => {
    setSelectedOption(idx);
    if (idx === lesson.quiz.answerIndex && !isQuizAlreadySolved) {
      onSolveQuiz(lesson);
    }
  };

  const courseDoneCount = course.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;

  return (
    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 py-6 sm:py-8">
      {/* Compact Workspace Breadcrumb Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToCourses}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>පාඨමාලා</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">/</span>
          <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
            {course.title}
          </h2>
          <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
            · {courseDoneCount} / {course.lessons.length} සම්පූර්ණයි
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              isBookmarked
                ? 'border-amber-400/60 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} aria-hidden="true" />
            <span>{isBookmarked ? 'සුරැකි පාඩමක්' : 'සලකුණු කරන්න'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileListOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap"
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>පාඩම්</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar + Two-Zone Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Lesson List Sidebar */}
        <aside
          className={`${
            mobileListOpen ? 'block' : 'hidden'
          } lg:block lg:col-span-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] p-3 lg:sticky lg:top-20`}
          aria-label="පාඩම් ලැයිස්තුව"
        >
          <div className="px-2.5 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            පාඩම් ලැයිස්තුව ({courseDoneCount}/{course.lessons.length})
          </div>
          <nav className="space-y-1">
            {course.lessons.map((item) => {
              const active = item.id === lesson.id;
              const done = progress.completedLessons.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectLesson(item.id);
                    setMobileListOpen(false);
                  }}
                  className={`w-full text-left flex items-start gap-2.5 px-2.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span className="leading-snug">
                    <span className="tabular-nums mr-1">{item.number}.</span>
                    {item.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Lesson Content + Playground Split */}
        <div className="lg:col-span-9 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Concept Deck */}
          <article className="xl:col-span-6 space-y-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] p-5 sm:p-7">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-2 tabular-nums">
                පාඩම {lesson.number} · මිනිත්තු {lesson.durationMin} · {lesson.xpReward} XP
              </div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug mb-3">
                {lesson.title}
              </h1>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {lesson.summary}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] leading-[1.8] text-slate-700 dark:text-slate-200">
              {lesson.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              {lesson.bullets && (
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
                  {lesson.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </div>

            {lesson.syntaxNotes && lesson.syntaxNotes.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">
                  ප්‍රධාන Syntax සටහන්
                </h3>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
                  {lesson.syntaxNotes.map((s, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-3.5 py-2.5 bg-slate-50/70 dark:bg-[#0B1220]/70">
                      <code className="text-xs font-mono text-sky-700 dark:text-sky-300">{s.code}</code>
                      <span className="text-xs text-slate-600 dark:text-slate-400">{s.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {lesson.tip && (
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/25 p-3.5 text-sm text-amber-900 dark:text-amber-200">
                <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{lesson.tip}</span>
              </div>
            )}

            {/* Practice Challenge */}
            <div className="rounded-lg border border-sky-200 dark:border-sky-900/50 bg-sky-50/70 dark:bg-sky-950/25 p-4 space-y-3">
              <div className="text-xs font-semibold text-sky-700 dark:text-sky-300">ප්‍රායෝගික අභ්‍යාසය</div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{lesson.challenge}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSolution((prev) => !prev)}
                  className="text-xs font-medium text-sky-700 dark:text-sky-300 hover:underline cursor-pointer"
                >
                  {showSolution ? 'උදාහරණ පිළිතුර සඟවන්න' : 'උදාහරණ පිළිතුර බලන්න'}
                </button>
                {showSolution && (
                  <button
                    type="button"
                    onClick={() => setEditorCode(lesson.solutionCode)}
                    className="text-xs font-medium text-slate-700 dark:text-slate-300 hover:underline cursor-pointer"
                  >
                    Editor එකට දාන්න
                  </button>
                )}
              </div>
              {showSolution && (
                <pre className="font-mono text-xs bg-[#090F1D] text-slate-100 p-3 rounded-lg overflow-x-auto leading-relaxed">
                  {lesson.solutionCode}
                </pre>
              )}
            </div>

            {/* Interactive Quiz */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">පොඩි ප්‍රශ්නයක් (Quiz)</h3>
                {isQuizAlreadySolved && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    නිවැරදිව විසඳා ඇත
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{lesson.quiz.question}</p>
              <div className="grid gap-2">
                {lesson.quiz.options.map((opt, idx) => {
                  const chosen = selectedOption === idx;
                  const isCorrect = idx === lesson.quiz.answerIndex;
                  let style =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1220] text-slate-800 dark:text-slate-200 hover:border-sky-400';
                  if (selectedOption !== null) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                    } else if (chosen && !isCorrect) {
                      style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleOptionClick(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${style}`}
                    >
                      <span className="font-mono text-[13px]">{opt}</span>
                      {selectedOption !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      )}
                      {selectedOption !== null && chosen && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    selectedOption === lesson.quiz.answerIndex
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {selectedOption === lesson.quiz.answerIndex ? 'නිවැරදියි! ' : 'නැවත උත්සාහ කරන්න. '}
                  {lesson.quiz.explanation}
                </p>
              )}
            </div>

            {/* Personal Study Notes */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <label
                htmlFor="lesson-note"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <NotebookPen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>මගේ පෞද්ගලික සටහන් (ස්වයංක්‍රීයව සුරැකේ)</span>
              </label>
              <textarea
                id="lesson-note"
                value={noteValue}
                onChange={(e) => onUpdateNote(lesson.id, e.target.value)}
                rows={2}
                placeholder="මේ පාඩමෙන් මතක තියාගන්න ඕනේ දේවල් මෙතන ලියන්න..."
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1220] px-3 py-2 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 resize-y"
              />
            </div>

            {/* Completion & Navigation Controls */}
            <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onToggleComplete(lesson)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isCompleted
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-950'
                }`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isCompleted ? 'සම්පූර්ණයි' : 'ඉවරයි ලකුණු කරන්න'}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && onSelectLesson(prevLesson.id)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>කලින්</span>
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && onSelectLesson(nextLesson.id)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  <span>ඊළඟ පාඩම</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Right Interactive Stage: Code Editor & Live Runner */}
          <div className="xl:col-span-6 xl:sticky xl:top-20">
            <CodePlayground
              runner={course.runner}
              code={editorCode}
              onCodeChange={setEditorCode}
              initialCode={lesson.starterCode}
              onReset={() => setEditorCode(lesson.starterCode)}
              onSaveSnippet={(codeToSave) => onSaveSnippet(`${course.shortName}: ${lesson.title}`, codeToSave)}
              editorMinHeight="min-h-[280px]"
              showSqlSchema={course.runner === 'sql'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
