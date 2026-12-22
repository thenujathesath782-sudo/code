import { useState } from 'react';
import { Award, Bookmark, CheckCircle2, RotateCcw } from 'lucide-react';
import { COURSES, getTotalLessonsCount } from '../data/courses';
import { UserProgress } from '../types';

interface ProgressViewProps {
  progress: UserProgress;
  onOpenLesson: (courseId: string, lessonId: string) => void;
  onResetProgress: () => void;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function ProgressView({ progress, onOpenLesson, onResetProgress }: ProgressViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const totalLessons = getTotalLessonsCount();
  const completedCount = progress.completedLessons.length;
  const quizCount = progress.solvedQuizzes.length;
  const overallPct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  const pythonCourse = COURSES.find((c) => c.id === 'python');
  const pythonAllDone = pythonCourse
    ? pythonCourse.lessons.every((l) => progress.completedLessons.includes(l.id))
    : false;

  const startedCoursesCount = COURSES.filter((c) =>
    c.lessons.some((l) => progress.completedLessons.includes(l.id))
  ).length;

  const milestones: Milestone[] = [
    {
      id: 'first-step',
      title: 'පළමු පියවර',
      description: 'පළමු පාඩම සම්පූර්ණ කරන්න.',
      unlocked: completedCount >= 1,
    },
    {
      id: 'quiz-starter',
      title: 'Quiz දක්ෂයා',
      description: 'ප්‍රශ්න 3කට නිවැරදි පිළිතුරු දෙන්න.',
      unlocked: quizCount >= 3,
    },
    {
      id: 'xp-100',
      title: '100 XP කඩඉම',
      description: 'මුළු XP ලකුණු 100ක් රැස් කරන්න.',
      unlocked: progress.xp >= 100,
    },
    {
      id: 'multi-lang',
      title: 'බහු-භාෂා ගවේෂකයා',
      description: 'වෙනස් භාෂා 2කින් පාඩම් අවසන් කරන්න.',
      unlocked: startedCoursesCount >= 2,
    },
    {
      id: 'python-done',
      title: 'Python සම්පූර්ණයි',
      description: 'Python පාඨමාලාවේ සියලුම පාඩම් අවසන් කරන්න.',
      unlocked: pythonAllDone,
    },
    {
      id: 'master',
      title: 'CodeSinhalen ශූරයා',
      description: 'පාඩම් සියල්ලම සම්පූර්ණ කරන්න.',
      unlocked: totalLessons > 0 && completedCount === totalLessons,
    },
  ];

  const bookmarkedItems = COURSES.flatMap((course) =>
    course.lessons
      .filter((lesson) => progress.bookmarkedLessons.includes(lesson.id))
      .map((lesson) => ({ course, lesson }))
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            ඔබේ ඉගෙනුම් ප්‍රගතිය
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ඔබගේ සියලු දත්ත, ලකුණු සහ සටහන් මෙම browser එකෙහි ආරක්ෂිතව සුරැකේ.
          </p>
        </div>

        {/* Inline safe confirmation (no window.confirm) */}
        <div className="flex items-center gap-2 shrink-0">
          {!confirmingReset ? (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-300 dark:border-rose-900/70 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ප්‍රගතිය මුලටම ගන්න</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-600 dark:text-slate-300">ඇත්තටම මකන්නද?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-3 py-1.5 rounded-md bg-rose-600 hover:bg-rose-500 text-white font-semibold cursor-pointer"
              >
                ඔව්, මකන්න
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                එපා
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
        <div className="py-6 pr-4 lg:px-6 lg:first:pl-0">
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">{progress.xp} XP</div>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">මුළු XP ලකුණු</div>
        </div>
        <div className="py-6 pl-4 lg:px-6">
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedCount} / {totalLessons}
          </div>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">සම්පූර්ණ පාඩම් ({overallPct}%)</div>
        </div>
        <div className="py-6 pr-4 lg:px-6">
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">{quizCount}</div>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">විසඳූ Quiz ගණන</div>
        </div>
        <div className="py-6 pl-4 lg:px-6 lg:last:pr-0">
          <div className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">{progress.streakDays}</div>
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">අඛණ්ඩ ඉගෙනුම් දින</div>
        </div>
      </div>

      {/* Course Mastery Breakdown */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">පාඨමාලා අනුව ප්‍රගතිය</h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C]">
          {COURSES.map((course) => {
            const total = course.lessons.length;
            const done = course.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            const nextLesson = course.lessons.find((l) => !progress.completedLessons.includes(l.id)) || course.lessons[0];

            return (
              <div key={course.id} className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">{course.title}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                      {done} / {total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct === 100 ? 'bg-emerald-500' : 'bg-sky-600 dark:bg-sky-400'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLesson(course.id, nextLesson.id)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {pct === 100 ? 'නැවත බලන්න' : done > 0 ? 'කරගෙන යන්න' : 'අරඹන්න'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Milestones */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">ජයග්‍රහණ (Milestones)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {milestones.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border p-5 flex items-start gap-3 ${
                m.unlocked
                  ? 'border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] opacity-75'
              }`}
            >
              {m.unlocked ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Award className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{m.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{m.description}</p>
                <div className="text-[11px] font-medium mt-2 text-slate-500 dark:text-slate-400">
                  {m.unlocked ? 'ලබාගෙන ඇත' : 'තවම විවෘත නැත'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bookmarked Lessons */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">සලකුණු කළ පාඩම් ({bookmarkedItems.length})</h2>
        {bookmarkedItems.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            ඔබ තවම කිසිම පාඩමක් සලකුණු කර නැත. පාඩමක් ඇතුළේ තියෙන "සලකුණු කරන්න" button එක ඔබන්න.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedItems.map(({ course, lesson }) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onOpenLesson(course.id, lesson.id)}
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] p-4 flex items-center justify-between gap-3 hover:border-sky-500/60 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <Bookmark className="h-4 w-4 text-amber-500 fill-current shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400">{course.shortName}</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {lesson.number}. {lesson.title}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-sky-600 dark:text-sky-400 shrink-0">විවෘත කරන්න</span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
