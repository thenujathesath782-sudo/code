import { UserProgress } from '../types';

const STORAGE_KEY = 'codesinhalen_state_v2';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createDefaultProgress(): UserProgress {
  return {
    completedLessons: [],
    solvedQuizzes: [],
    bookmarkedLessons: [],
    notes: {},
    xp: 0,
    streakDays: 0,
    lastActiveDate: '',
    lastVisited: null,
    snippets: [],
    theme: 'dark',
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      solvedQuizzes: Array.isArray(parsed.solvedQuizzes) ? parsed.solvedQuizzes : [],
      bookmarkedLessons: Array.isArray(parsed.bookmarkedLessons) ? parsed.bookmarkedLessons : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '',
      lastVisited:
        parsed.lastVisited && typeof parsed.lastVisited.courseId === 'string' && typeof parsed.lastVisited.lessonId === 'string'
          ? parsed.lastVisited
          : null,
      snippets: Array.isArray(parsed.snippets) ? parsed.snippets : [],
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function bumpStreak(progress: UserProgress): { streakDays: number; lastActiveDate: string } {
  const today = getTodayIso();
  if (progress.lastActiveDate === today) {
    return { streakDays: Math.max(1, progress.streakDays), lastActiveDate: today };
  }
  if (progress.lastActiveDate === getYesterdayIso()) {
    return { streakDays: progress.streakDays + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}
