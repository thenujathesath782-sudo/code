import React, { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../data/glossary';
import { ALL_LESSONS } from '../data/curriculum';
import { DemoAccountState, GlossaryItem, ProgressState } from '../types';
import { formatUsd } from '../lib/marketSim';

interface Props {
  progress: ProgressState;
  demoAccount: DemoAccountState;
  onResetProgress: () => void;
}

const CATEGORIES: ('All' | GlossaryItem['category'])[] = [
  'All',
  'මූලික',
  'Orders & Math',
  'Charts & Patterns',
  'Indicators',
  'Risk & Psychology',
];

export const GlossaryView: React.FC<Props> = ({ progress, demoAccount, onResetProgress }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | GlossaryItem['category']>('All');
  const [confirmReset, setConfirmReset] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.sinhalaTitle.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const completed = progress.completedLessons.length;
  const total = ALL_LESSONS.length;
  const quizAttempts = Object.values(progress.quizScores);
  const quizCorrect = quizAttempts.filter((v) => v === 1).length;
  const demoNet = demoAccount.balance - demoAccount.initialBalance;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-10">
      {/* Progress Summary */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">ඔබේ ඉගෙනීමේ වාර්තාව</p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">ප්‍රගතිය සහ Trading ශබ්දකෝෂය</h1>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 self-start sm:self-auto whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              ප්‍රගතිය මකන්න
            </button>
          ) : (
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-rose-600 text-white font-medium whitespace-nowrap"
              >
                ඔව්, මකන්න
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 whitespace-nowrap"
              >
                එපා
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">සම්පූර්ණ කළ පාඩම්</p>
            <p className="text-xl font-mono tabular-nums font-bold text-slate-900 dark:text-white mt-1">
              {completed} / {total}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Quiz නිවැරදි පිළිතුරු</p>
            <p className="text-xl font-mono tabular-nums font-bold text-sky-600 dark:text-sky-400 mt-1">
              {quizCorrect} / {quizAttempts.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Demo වැසූ ට්‍රේඩ්</p>
            <p className="text-xl font-mono tabular-nums font-bold text-slate-900 dark:text-white mt-1">
              {demoAccount.history.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Demo ශුද්ධ ප්‍රතිඵලය</p>
            <p
              className={`text-xl font-mono tabular-nums font-bold mt-1 ${
                demoNet >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {demoNet >= 0 ? '+' : ''}{formatUsd(demoNet)}
            </p>
          </div>
        </div>
      </section>

      {/* Search & Category filters */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="වචනයක් සොයන්න (උදා: Pip, Spread, RSI, Support)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111B2E] text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                  category === cat
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] text-slate-600 dark:text-slate-300 hover:border-emerald-400/50'
                }`}
              >
                {cat === 'All' ? 'සියල්ල' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms Grid */}
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
            "{query}" සඳහා ගැළපෙන වචනයක් හමු නොවුණි.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">{item.term}</h2>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">{item.category}</span>
                </div>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{item.sinhalaTitle}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.definition}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80 leading-relaxed">
                  උදාහරණය: {item.example}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
