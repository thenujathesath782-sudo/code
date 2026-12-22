import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Play, RotateCcw, Save, AlertCircle, CheckCircle2, Table2 } from 'lucide-react';
import { RunResult, RunnerType } from '../types';
import { buildJsSandboxSrcDoc, runCppCode, runPythonCode, runSqlQuery } from '../lib/runners';
import { SQL_TABLES } from '../data/sqlTables';

interface CodePlaygroundProps {
  runner: RunnerType;
  code: string;
  onCodeChange: (next: string) => void;
  initialCode?: string;
  onReset?: () => void;
  onSaveSnippet?: (code: string) => void;
  editorMinHeight?: string;
  autoRunHtml?: boolean;
  showSqlSchema?: boolean;
}

const RUNNER_LABELS: Record<RunnerType, string> = {
  python: 'Python Playground',
  javascript: 'JavaScript Playground',
  html: 'HTML & CSS Live Preview',
  cpp: 'C++ Simulator',
  sql: 'SQL Query Runner',
};

export function CodePlayground({
  runner,
  code,
  onCodeChange,
  initialCode,
  onReset,
  onSaveSnippet,
  editorMinHeight = 'min-h-[240px]',
  autoRunHtml = true,
  showSqlSchema = false,
}: CodePlaygroundProps) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [htmlDoc, setHtmlDoc] = useState<string>(runner === 'html' ? code : '');
  const [jsSrcDoc, setJsSrcDoc] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [activeSchemaTable, setActiveSchemaTable] = useState<string>(SQL_TABLES[0].name);
  const activeRunIdRef = useRef<string>('');
  const timeoutRef = useRef<number | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  // Reset output when switching runner or lesson starter code
  useEffect(() => {
    setResult(null);
    if (runner === 'html') {
      setHtmlDoc(code);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runner, initialCode]);

  // Auto-update HTML preview smoothly
  useEffect(() => {
    if (runner !== 'html' || !autoRunHtml) return;
    const t = window.setTimeout(() => setHtmlDoc(code), 220);
    return () => window.clearTimeout(t);
  }, [code, runner, autoRunHtml]);

  // Listen for sandboxed JS iframe execution results
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || data.type !== 'codesinhalen-js-result') return;
      if (data.runId !== activeRunIdRef.current) return;
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      setResult({
        outputLines: Array.isArray(data.outputLines) ? data.outputLines : [],
        error: typeof data.error === 'string' ? data.error : undefined,
        durationMs: typeof data.durationMs === 'number' ? data.durationMs : 1,
      });
    };
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('message', onMessage);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const execute = () => {
    if (runner === 'html') {
      setHtmlDoc(code);
      setResult({ outputLines: ['Live preview යාවත්කාලීන කරන ලදී.'], durationMs: 1 });
      return;
    }
    if (runner === 'python') {
      setResult(runPythonCode(code));
      return;
    }
    if (runner === 'cpp') {
      setResult(runCppCode(code));
      return;
    }
    if (runner === 'sql') {
      setResult(runSqlQuery(code));
      return;
    }
    if (runner === 'javascript') {
      const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      activeRunIdRef.current = runId;
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      setJsSrcDoc(buildJsSandboxSrcDoc(code, runId));
      timeoutRef.current = window.setTimeout(() => {
        if (activeRunIdRef.current === runId) {
          setResult({
            outputLines: [],
            error: 'Code එක ධාවනය වීමට වැඩි වේලාවක් ගත වූ නිසා නවත්වන ලදී.',
            durationMs: 2500,
          });
        }
      }, 2500);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      execute();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '    ' + code.slice(end);
      onCodeChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSave = () => {
    if (!onSaveSnippet) return;
    onSaveSnippet(code);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  const lineCount = Math.max(6, code.split('\n').length);
  const selectedTable = SQL_TABLES.find((t) => t.name === activeSchemaTable) || SQL_TABLES[0];

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1526] overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#111B2E]">
        <div className="min-w-0 flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <span className="truncate">{RUNNER_LABELS[runner]}</span>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
          <span className="hidden sm:inline text-slate-400 dark:text-slate-500 whitespace-nowrap">Ctrl + Enter</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {onSaveSnippet && (
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              title="Snippet එකක් ලෙස සුරකින්න"
            >
              {savedNotice ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Save className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{savedNotice ? 'සුරැකුණා' : 'සුරකින්න'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            title="Code එක Copy කරන්න"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          {onReset && (
            <button
              type="button"
              onClick={() => {
                onReset();
                setResult(null);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              title="මුල් Code එකට යන්න"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">මුල් Code එක</span>
            </button>
          )}
          <button
            type="button"
            onClick={execute}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Run කරන්න</span>
          </button>
        </div>
      </div>

      {/* Code Editor with line numbers */}
      <div className="relative flex bg-[#090F1D] text-slate-100">
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="select-none py-4 pl-3 pr-2 text-right font-mono text-xs leading-[1.7] text-slate-500 bg-[#070C18] border-r border-slate-800/80 tabular-nums overflow-hidden"
        >
          {Array.from({ length: lineCount }).map((_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={(e) => {
            if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
          }}
          spellCheck={false}
          aria-label={`${RUNNER_LABELS[runner]} code editor`}
          className={`code-font custom-scrollbar w-full ${editorMinHeight} resize-y bg-transparent p-4 text-[13px] leading-[1.7] text-slate-100 focus:outline-none`}
        />
      </div>

      {/* Hidden JS sandbox iframe */}
      {runner === 'javascript' && jsSrcDoc && (
        <iframe
          key={activeRunIdRef.current}
          title="JavaScript Sandbox Runner"
          sandbox="allow-scripts"
          srcDoc={jsSrcDoc}
          className="hidden"
        />
      )}

      {/* Output Area */}
      {runner === 'html' ? (
        <div className="border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-[#111B2E] border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <span>සජීවී පෙරදසුන (Live Preview)</span>
          </div>
          <iframe
            title="HTML CSS Live Preview"
            sandbox="allow-scripts"
            srcDoc={htmlDoc}
            className="w-full h-56 sm:h-64 bg-white border-0"
          />
        </div>
      ) : (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080E1A]">
          <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-slate-200/80 dark:border-slate-800/80 text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">ප්‍රතිඵලය (Output)</span>
            {result && !result.error && (
              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                සාර්ථකයි · {result.durationMs}ms
              </span>
            )}
            {result?.error && (
              <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-medium">
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                දෝෂයකි
              </span>
            )}
          </div>

          <div className="p-4 min-h-[110px] max-h-80 overflow-auto custom-scrollbar">
            {!result && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                "Run කරන්න" button එක ඔබලා (හෝ Ctrl + Enter) ඔබේ code එකේ ප්‍රතිඵලය මෙතනින් බලන්න.
              </p>
            )}

            {result && result.outputLines.length > 0 && !result.sqlResult && (
              <pre className="font-mono text-[13px] leading-relaxed text-emerald-800 dark:text-emerald-300 whitespace-pre-wrap">
                {result.outputLines.join('\n')}
              </pre>
            )}

            {result && result.outputLines.length === 0 && !result.error && !result.sqlResult && (
              <p className="text-sm text-slate-500 dark:text-slate-400">(Output එකක් නැත)</p>
            )}

            {result?.sqlResult && (
              <div className="space-y-2.5">
                <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                  {result.outputLines[0]}
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-200">
                      <tr>
                        {result.sqlResult.columns.map((col) => (
                          <th key={col} className="px-3 py-2 font-mono font-semibold border-b border-slate-200 dark:border-slate-800 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#0B1220]">
                      {result.sqlResult.rows.length === 0 ? (
                        <tr>
                          <td colSpan={result.sqlResult.columns.length} className="px-3 py-4 text-center text-slate-500">
                            ගැළපෙන දත්ත හමු නොවුණි.
                          </td>
                        </tr>
                      ) : (
                        result.sqlResult.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2 text-slate-800 dark:text-slate-200 tabular-nums whitespace-nowrap">
                                {cell === null ? 'NULL' : String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {result?.error && (
              <div className="mt-2 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2.5 text-sm text-rose-800 dark:text-rose-200">
                {result.error}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Optional SQL Sample Tables Inspector */}
      {showSqlSchema && runner === 'sql' && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1526] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Table2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>භාවිතා කළ හැකි Sample වගු</span>
            </div>
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
              {SQL_TABLES.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setActiveSchemaTable(t.name)}
                  className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                    activeSchemaTable === t.name
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            {selectedTable.sinhalaLabel} · Columns: <span className="font-mono">{selectedTable.columns.join(', ')}</span>
          </p>
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300">
                <tr>
                  {selectedTable.columns.map((c) => (
                    <th key={c} className="px-2.5 py-1.5 font-mono font-medium border-b border-slate-200 dark:border-slate-800 whitespace-nowrap">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {selectedTable.rows.slice(0, 4).map((r) => (
                  <tr key={String(r.id)}>
                    {selectedTable.columns.map((c) => (
                      <td key={c} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300 tabular-nums whitespace-nowrap">
                        {String(r[c])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
