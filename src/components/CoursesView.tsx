import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { COURSES } from '../data/courses';
import { TrackCategory, UserProgress } from '../types';
import { SafeImage } from './SafeImage';

interface CoursesViewProps {
  progress: UserProgress;
  onOpenCourse: (courseId: string) => void;
}

const FILTER_TABS: Array<{ id: 'all' | TrackCategory; label: string }> = [
  { id: 'all', label: 'සියල්ල' },
  { id: 'beginner', label: 'ආරම්භක' },
  { id: 'web', label: 'Web නිර්මාණය' },
  { id: 'systems_data', label: 'Systems & Data' },
];

export function CoursesView({ progress, onOpenCourse }: CoursesViewProps) {
  const [filter, setFilter] = useState<'all' | TrackCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (filter !== 'all' && course.category !== filter) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.shortName.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.usedFor.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
          සියලුම පාඨමාලා
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          මුල සිටම අරඹන අයට Python හෝ HTML &amp; CSS හොඳම ආරම්භයයි. පහත පෙරහන් (filters) පාවිච්චි කරලා ඔබට ගැළපෙන පාඨමාලාව තෝරගන්න.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 self-start"
          role="tablist"
          aria-label="පාඨමාලා වර්ගය"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="භාෂාවක් සොයන්න (උදා: Python)"
            aria-label="භාෂාවක් සොයන්න"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A2C] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Filtered Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C]">
          <p className="text-slate-600 dark:text-slate-300 text-sm mb-3">
            &ldquo;{query}&rdquo; සඳහා ගැළපෙන පාඨමාලා හමු නොවුණි.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
          >
            පෙරහන් ඉවත් කරන්න
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => {
            const total = course.lessons.length;
            const done = course.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const totalXp = course.lessons.reduce((sum, l) => sum + l.xpReward, 0);
            const pct = total ? Math.round((done / total) * 100) : 0;

            return (
              <div
                key={course.id}
                className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] overflow-hidden"
              >
                <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                  <SafeImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackLabel={course.shortName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-2 tabular-nums">
                    {course.levelLabel} · පාඩම් {total} · {totalXp} XP
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
                    {course.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                    {course.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                    <span className="font-medium text-slate-700 dark:text-slate-300">භාවිතා කරන ක්ෂේත්‍ර: </span>
                    {course.usedFor}
                  </p>
                  <div className="space-y-3 mt-auto">
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {done} / {total} සම්පූර්ණයි
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{done > 0 ? 'කරගෙන යන්න' : 'විවෘත කරන්න'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Beginner Comparison Guide */}
      <section className="pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-4">
          මුලින්ම මොන භාෂාවෙන්ද පටන් ගන්න ඕනේ?
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm border-collapse bg-white dark:bg-[#111A2C]">
            <thead className="bg-slate-50 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 text-xs">
              <tr>
                <th className="px-4 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">භාෂාව</th>
                <th className="px-4 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">වඩාත් සුදුසු වන්නේ</th>
                <th className="px-4 py-3 font-semibold border-b border-slate-200 dark:border-slate-800">පාඩම්</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {COURSES.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenCourse(c.id)}
                      className="hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer"
                    >
                      {c.shortName}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{c.usedFor}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    පාඩම් {c.lessons.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
