export type RunnerType = 'python' | 'javascript' | 'html' | 'cpp' | 'sql';

export type TrackCategory = 'beginner' | 'web' | 'systems_data';

export type AppView = 'home' | 'courses' | 'lesson' | 'playground' | 'progress';

export type ThemeMode = 'dark' | 'light';

export interface LessonQuiz {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface SyntaxItem {
  code: string;
  meaning: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  durationMin: number;
  xpReward: number;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
  syntaxNotes?: SyntaxItem[];
  tip?: string;
  challenge: string;
  starterCode: string;
  solutionCode: string;
  quiz: LessonQuiz;
}

export interface Course {
  id: string;
  title: string;
  shortName: string;
  category: TrackCategory;
  levelLabel: string;
  runner: RunnerType;
  image: string;
  imageAlt: string;
  description: string;
  usedFor: string;
  lessons: Lesson[];
}

export interface SavedSnippet {
  id: string;
  title: string;
  runner: RunnerType;
  code: string;
  updatedAt: string;
}

export interface UserProgress {
  completedLessons: string[];
  solvedQuizzes: string[];
  bookmarkedLessons: string[];
  notes: Record<string, string>;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  lastVisited: {
    courseId: string;
    lessonId: string;
  } | null;
  snippets: SavedSnippet[];
  theme: ThemeMode;
}

export interface SqlTable {
  name: string;
  sinhalaLabel: string;
  columns: string[];
  rows: Array<Record<string, string | number>>;
}

export interface SqlQueryResult {
  columns: string[];
  rows: Array<Array<string | number | null>>;
  rowCount: number;
}

export interface RunResult {
  outputLines: string[];
  error?: string;
  sqlResult?: SqlQueryResult;
  durationMs: number;
}
