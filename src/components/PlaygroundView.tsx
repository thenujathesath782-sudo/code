import { useState } from 'react';
import { Trash2, FolderOpen } from 'lucide-react';
import { PLAYGROUND_PRESETS } from '../data/playgroundTemplates';
import { RunnerType, SavedSnippet } from '../types';
import { CodePlayground } from './CodePlayground';

interface PlaygroundViewProps {
  snippets: SavedSnippet[];
  onSaveSnippet: (runner: RunnerType, title: string, code: string) => void;
  onDeleteSnippet: (id: string) => void;
}

export function PlaygroundView({ snippets, onSaveSnippet, onDeleteSnippet }: PlaygroundViewProps) {
  const [activeRunner, setActiveRunner] = useState<RunnerType>('python');
  const [codeByRunner, setCodeByRunner] = useState<Record<RunnerType, string>>(() => {
    const map = {} as Record<RunnerType, string>;
    PLAYGROUND_PRESETS.forEach((p) => {
      map[p.runner] = p.defaultCode;
    });
    return map;
  });
  const [snippetTitle, setSnippetTitle] = useState('');

  const preset = PLAYGROUND_PRESETS.find((p) => p.runner === activeRunner) || PLAYGROUND_PRESETS[0];
  const currentCode = codeByRunner[activeRunner];

  const handleLoadSnippet = (snippet: SavedSnippet) => {
    setActiveRunner(snippet.runner);
    setCodeByRunner((prev) => ({ ...prev, [snippet.runner]: snippet.code }));
    setSnippetTitle(snippet.title);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 mb-2">
            Code Playground
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            ඕනෑම භාෂාවක් තෝරා නිදහසේ code ලියලා run කරලා, ඔබේ ප්‍රියතම snippets සුරකින්න.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="snippet-title" className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
            සුරකින Snippet එකේ නම (විකල්ප)
          </label>
          <input
            id="snippet-title"
            type="text"
            value={snippetTitle}
            onChange={(e) => setSnippetTitle(e.target.value)}
            placeholder="උදා: මගේ පළමු loop එක"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111A2C] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Language Selector Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 self-start"
          role="tablist"
          aria-label="භාෂාව තෝරන්න"
        >
          {PLAYGROUND_PRESETS.map((p) => {
            const active = p.runner === activeRunner;
            return (
              <button
                key={p.runner}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveRunner(p.runner)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">{preset.description}</span>
      </div>

      <CodePlayground
        runner={activeRunner}
        code={currentCode}
        onCodeChange={(next) => setCodeByRunner((prev) => ({ ...prev, [activeRunner]: next }))}
        initialCode={preset.defaultCode}
        onReset={() => setCodeByRunner((prev) => ({ ...prev, [activeRunner]: preset.defaultCode }))}
        onSaveSnippet={(codeToSave) => {
          const title = snippetTitle.trim() || `${preset.label} Snippet`;
          onSaveSnippet(activeRunner, title, codeToSave);
          setSnippetTitle('');
        }}
        editorMinHeight="min-h-[320px]"
        showSqlSchema={activeRunner === 'sql'}
      />

      {/* Saved Snippets Section */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            සුරැකි Code Snippets ({snippets.length})
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">Browser එකේ සුරැකේ</span>
        </div>

        {snippets.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
            තවම snippets සුරැක නැත. උඩ "සුරකින්න" button එක ඔබලා ඔබේ code එක මෙතනට එකතු කරන්න.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {snippets.map((sn) => (
              <div
                key={sn.id}
                className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] p-4 gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {sn.title}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {sn.runner.toUpperCase()} · {new Date(sn.updatedAt).toLocaleDateString('si-LK')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteSnippet(sn.id)}
                    aria-label="Snippet එක මකන්න"
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <pre className="font-mono text-[11px] bg-[#090F1D] text-slate-300 rounded-lg p-2.5 overflow-hidden max-h-20 whitespace-pre-wrap">
                  {sn.code}
                </pre>
                <button
                  type="button"
                  onClick={() => handleLoadSnippet(sn)}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Editor එකට ගන්න</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
