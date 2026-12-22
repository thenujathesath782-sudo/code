import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { MODULES, ALL_LESSONS } from '../data/curriculum';
import { ProgressState } from '../types';

interface Props {
  progress: ProgressState;
  onSelectLesson: (lessonId: string) => void;
}

export const LessonsView: React.FC<Props> = ({ progress, onSelectLesson }) => {
  const [selectedModule, setSelectedModule] = useState<string>('all');

  const completedSet = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);
  const totalCount = ALL_LESSONS.length;
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  const visibleModules = useMemo(
    () => (selectedModule === 'all' ? MODULES : MODULES.filter((m) => m.id === selectedModule)),
    [selectedModule]
  );

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-8">
      {/* Header & Progress */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            සම්පූර්ණ පාඨමාලාව · අදියර 7 · පාඩම් {totalCount}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            මුල සිටම Trading පාඩම් මාලාව
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            කිසිම දෙයක් නොදන්නා කෙනෙකුට වුවද පියවරෙන් පියවර කියවා, රූප සටහන් අත්හදා බලා, ප්‍රශ්නවලට පිළිතුරු දී ප්‍රායෝගිකව ඉගෙන ගන්න.
          </p>
        </div>

        <div className="min-w-[240px] space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>ඔබේ ප්‍රගතිය</span>
            <span className="font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
              {completedCount} / {totalCount} ({percent}%)
            </span>
          </div>
          <div className="h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stage Filter Controls */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 custom-scrollbar">
        <button
          type="button"
          onClick={() => setSelectedModule('all')}
          className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
            selectedModule === 'all'
              ? 'bg-emerald-600 text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
          }`}
        >
          සියලු අදියර (7)
        </button>
        {MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelectedModule(m.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              selectedModule === m.id
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
            }`}
          >
            {m.number}. {m.title}
          </button>
        ))}
      </div>

      {/* Modules & Lessons */}
      <div className="space-y-12">
        {visibleModules.map((mod) => {
          const modLessons = ALL_LESSONS.filter((l) => l.moduleId === mod.id);
          const doneInMod = modLessons.filter((l) => completedSet.has(l.id)).length;

          return (
            <section key={mod.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {mod.number}. {mod.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{mod.description}</p>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                  {mod.levelLabel} · {doneInMod}/{modLessons.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modLessons.map((lesson) => {
                  const isDone = completedSet.has(lesson.id);
                  const isLast = progress.lastLessonId === lesson.id;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onSelectLesson(lesson.id)}
                      className={`group text-left p-5 rounded-xl border transition-all duration-150 flex flex-col justify-between gap-4 ${
                        isDone
                          ? 'bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-400'
                          : isLast
                          ? 'bg-white dark:bg-[#111B2E] border-sky-400/70 dark:border-sky-500/50 hover:border-sky-500'
                          : 'bg-white dark:bg-[#111B2E] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                          <span className="font-mono tabular-nums">
                            පාඩම {String(lesson.order).padStart(2, '0')} · {lesson.difficulty}
                          </span>
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                              <CheckCircle2 className="w-4 h-4" />
                              අවසන්
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1">
                              <Circle className="w-3.5 h-3.5 opacity-60" />
                              ඉගෙන ගන්න
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {lesson.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Clock className="w-3.5 h-3.5" />
                          විනාඩි {lesson.durationMinutes}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                          කියවන්න
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
