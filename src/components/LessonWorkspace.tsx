import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb, ShieldCheck } from 'lucide-react';
import { getModuleById, getNextLesson, getPrevLesson } from '../data/curriculum';
import { Lesson } from '../types';
import { InteractiveDiagram } from './InteractiveDiagram';

interface Props {
  lesson: Lesson;
  isCompleted: boolean;
  onBack: () => void;
  onSelectLesson: (lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onRecordQuizScore: (lessonId: string, correct: boolean) => void;
  onGoSimulator: () => void;
}

export const LessonWorkspace: React.FC<Props> = ({
  lesson,
  isCompleted,
  onBack,
  onSelectLesson,
  onToggleComplete,
  onRecordQuizScore,
  onGoSimulator,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setSelectedOption(null);
    setCheckedItems({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id]);

  const moduleInfo = getModuleById(lesson.moduleId);
  const prevLesson = getPrevLesson(lesson.id);
  const nextLesson = getNextLesson(lesson.id);

  const handleAnswer = (index: number) => {
    setSelectedOption(index);
    onRecordQuizScore(lesson.id, index === lesson.quiz.correctIndex);
  };

  const isQuizCorrect = selectedOption === lesson.quiz.correctIndex;

  return (
    <article className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-8">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          සියලු පාඩම් වෙත
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
          <span>{moduleInfo ? `${moduleInfo.number}. ${moduleInfo.title}` : ''}</span>
          <span aria-hidden="true">·</span>
          <span>පාඩම {lesson.order}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lesson.durationMinutes} min
          </span>
        </div>
      </div>

      {/* Lesson title */}
      <header className="space-y-3">
        <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
          {lesson.difficulty} මට්ටම · පියවරෙන් පියවර සරල පැහැදිලි කිරීම
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
          {lesson.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {lesson.subtitle}
        </p>
      </header>

      {/* Everyday Analogy box */}
      <section className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-300">
          <Lightbulb className="w-4 h-4 shrink-0" />
          {lesson.analogyTitle}
        </div>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
          {lesson.analogyBody}
        </p>
      </section>

      {/* Interactive Diagram */}
      {lesson.diagram && (
        <section className="space-y-2">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            ප්‍රායෝගික රූප සටහන
          </p>
          <InteractiveDiagram type={lesson.diagram} />
        </section>
      )}

      {/* Core Sections */}
      <div className="space-y-8">
        {lesson.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{sec.heading}</h2>
            {sec.body.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.8]">
                {paragraph}
              </p>
            ))}
            {sec.points && (
              <ul className="space-y-2.5 pt-1">
                {sec.points.map((point, ptIdx) => (
                  <li
                    key={ptIdx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Golden Rule */}
      <section className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-5 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          මතක තබාගත යුතු රන් රීතිය
        </div>
        <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
          {lesson.goldenRule}
        </p>
      </section>

      {/* Key Terms */}
      <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">මේ පාඩමේ වැදගත් වචන</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {lesson.keyTerms.map((item) => (
            <div
              key={item.term}
              className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E]"
            >
              <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">{item.term}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Self Checklist */}
      <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">මේ ටික ඔයාට පැහැදිලිද? (සලකුණු කරන්න)</h2>
        <div className="space-y-2">
          {lesson.checklist.map((item, idx) => (
            <label
              key={idx}
              className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] cursor-pointer hover:border-emerald-400/60 transition-colors"
            >
              <input
                type="checkbox"
                checked={!!checkedItems[idx]}
                onChange={(e) => setCheckedItems((prev) => ({ ...prev, [idx]: e.target.checked }))}
                className="mt-1 accent-emerald-600 w-4 h-4 shrink-0"
              />
              <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{item}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Quick Interactive Quiz */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-sky-600 dark:text-sky-400">පුංචි පරීක්ෂණයක්</p>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{lesson.quiz.question}</h2>
        </div>

        <div className="space-y-2.5">
          {lesson.quiz.options.map((opt, idx) => {
            const chosen = selectedOption === idx;
            const correct = idx === lesson.quiz.correctIndex;
            let cls =
              'border-slate-200 dark:border-slate-700 hover:border-emerald-500/60 text-slate-800 dark:text-slate-200';
            if (selectedOption !== null) {
              if (correct) {
                cls = 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300';
              } else if (chosen) {
                cls = 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div
            className={`p-4 rounded-lg border text-sm leading-relaxed ${
              isQuizCorrect
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-900 dark:text-amber-200'
            }`}
          >
            <strong className="font-semibold block mb-1">
              {isQuizCorrect ? 'නිවැරදියි!' : 'නැවත බලන්න:'}
            </strong>
            {lesson.quiz.explanation}
          </div>
        )}
      </section>

      {/* Mark Complete & Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
            isCompleted
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'සම්පූර්ණයි (අයින් කරන්න)' : 'පාඩම සම්පූර්ණයි'}
        </button>

        <div className="flex items-center justify-end gap-3">
          {prevLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              කලින් පාඩම
            </button>
          )}

          {nextLesson ? (
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 whitespace-nowrap"
            >
              ඊළඟ පාඩම
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoSimulator}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold whitespace-nowrap"
            >
              Demo ට්‍රේඩින් පටන් ගන්න
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
