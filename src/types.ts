export type AppView = 'home' | 'lessons' | 'lesson' | 'simulator' | 'calculators' | 'glossary';

export type ThemeMode = 'dark' | 'light';

export type DiagramType =
  | 'investing_vs_trading'
  | 'market_types'
  | 'bid_ask_spread'
  | 'pip_lot_leverage'
  | 'margin_equity'
  | 'order_types'
  | 'sl_tp_visual'
  | 'chart_types'
  | 'candlestick_builder'
  | 'single_patterns'
  | 'combo_patterns'
  | 'market_structure'
  | 'support_resistance'
  | 'breakout_fakeout'
  | 'chart_patterns'
  | 'moving_average'
  | 'rsi_meter'
  | 'macd_volume'
  | 'news_impact'
  | 'risk_one_percent'
  | 'risk_reward'
  | 'losing_streak'
  | 'psychology_cycle'
  | 'trading_styles';

export interface LessonTerm {
  term: string;
  meaning: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  points?: string[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  difficulty: 'මූලික' | 'මධ්‍යම' | 'වැදගත්';
  analogyTitle: string;
  analogyBody: string;
  diagram?: DiagramType;
  sections: LessonSection[];
  goldenRule: string;
  checklist: string[];
  keyTerms: LessonTerm[];
  quiz: QuizQuestion;
}

export interface Module {
  id: string;
  number: string;
  title: string;
  englishSubtitle: string;
  description: string;
  levelLabel: string;
}

export interface GlossaryItem {
  term: string;
  sinhalaTitle: string;
  category: 'මූලික' | 'Charts & Patterns' | 'Orders & Math' | 'Risk & Psychology' | 'Indicators';
  definition: string;
  example: string;
}

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type MarketId = 'EURUSD' | 'XAUUSD' | 'BTCUSD' | 'SPX500';

export interface MarketConfig {
  id: MarketId;
  name: string;
  sinhalaName: string;
  category: string;
  startPrice: number;
  decimals: number;
  volatility: number;
  pipSize: number;
  defaultSize: number;
  sizeLabel: string;
  tip: string;
}

export interface PaperPosition {
  id: string;
  marketId: MarketId;
  side: 'buy' | 'sell';
  entryPrice: number;
  size: number;
  stopLoss: number | null;
  takeProfit: number | null;
  openedAt: number;
}

export interface ClosedTrade {
  id: string;
  marketId: MarketId;
  side: 'buy' | 'sell';
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  reason: 'Manual' | 'Take Profit' | 'Stop Loss';
  closedAt: string;
}

export interface DemoAccountState {
  balance: number;
  initialBalance: number;
  positions: PaperPosition[];
  history: ClosedTrade[];
}

export interface ProgressState {
  completedLessons: string[];
  quizScores: Record<string, number>;
  lastLessonId: string | null;
}
