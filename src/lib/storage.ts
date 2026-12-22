import { DemoAccountState, ProgressState, ThemeMode } from '../types';

const PROGRESS_KEY = 'tradesinhalen_progress_v1';
const DEMO_KEY = 'tradesinhalen_demo_v1';
const THEME_KEY = 'tradesinhalen_theme_v1';

export const DEFAULT_PROGRESS: ProgressState = {
  completedLessons: [],
  quizScores: {},
  lastLessonId: null,
};

export const DEFAULT_DEMO_ACCOUNT: DemoAccountState = {
  balance: 10000,
  initialBalance: 10000,
  positions: [],
  history: [],
};

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadDemoAccount(): DemoAccountState {
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (!raw) return DEFAULT_DEMO_ACCOUNT;
    const parsed = JSON.parse(raw) as Partial<DemoAccountState>;
    return {
      balance: typeof parsed.balance === 'number' && Number.isFinite(parsed.balance) ? parsed.balance : 10000,
      initialBalance: typeof parsed.initialBalance === 'number' ? parsed.initialBalance : 10000,
      positions: Array.isArray(parsed.positions) ? parsed.positions : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return DEFAULT_DEMO_ACCOUNT;
  }
}

export function saveDemoAccount(state: DemoAccountState): void {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  } catch {
    return 'dark';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}
