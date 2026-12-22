import React from 'react';
import { ArrowRight, BookOpen, Calculator, LineChart } from 'lucide-react';
import { MODULES, ALL_LESSONS } from '../data/curriculum';
import { ProgressState } from '../types';
import { SafeImage } from './SafeImage';

import heroImg from '../assets/images/hero_trading_desk_1797981676114.jpg';
import globalMarketsImg from '../assets/images/stage_global_markets_1797981678193.jpg';
import candlesImg from '../assets/images/stage_charts_candles_1797981677151.jpg';
import riskBalanceImg from '../assets/images/stage_risk_balance_1797981678062.jpg';

interface Props {
  progress: ProgressState;
  onStartLearning: () => void;
  onOpenLessons: () => void;
  onOpenSimulator: () => void;
  onOpenCalculators: () => void;
  onOpenGlossary: () => void;
}

export const HomeView: React.FC<Props> = ({
  progress,
  onStartLearning,
  onOpenLessons,
  onOpenSimulator,
  onOpenCalculators,
  onOpenGlossary,
}) => {
  const completedCount = progress.completedLessons.length;
  const hasProgress = completedCount > 0;

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400">
              කිසිම දෙයක් නොදන්නා අයටත් · සරල සිංහලෙන් · 100% නොමිලේ
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-[1.2] tracking-tight">
              මුල සිටම Trading සරලව සිංහලෙන් ඉගෙන ගන්න
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              ට්‍රේඩින් කියන්නේ මොකක්ද කියලාවත් දන්නේ නැද්ද? කිසිම බයක් නෑ — Forex, Gold, Crypto, Candlestick Charts, Risk Management සහ Demo Practice හැමදේම පියවරෙන් පියවර තේරුම් ගන්න.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                {hasProgress ? 'පාඩම් ඉදිරියට යන්න' : 'මුල ඉඳලම පටන් ගන්න'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenSimulator}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap"
              >
                Demo ප්‍රැක්ටිස් කරන්න
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
              <SafeImage
                src={heroImg}
                alt="සන්සුන් නවීන ට්‍රේඩින් මේසයක් සහ Candlestick ප්‍රස්ථාරයක්"
                className="w-full h-full object-cover"
                fallbackTitle="TradeSinhalen"
              />
            </div>
          </div>
        </div>

        {/* Clean 4-column unboxed metrics strip */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
              07
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">පියවරෙන් පියවර අදියර</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
              {ALL_LESSONS.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">සම්පූර්ණ සිංහල පාඩම්</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
              $10,000
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">ව්‍යාජ Demo පුහුණු මුදල</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-mono tabular-nums font-bold text-slate-900 dark:text-white">
              {completedCount}/{ALL_LESSONS.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">ඔබ අවසන් කළ පාඩම්</p>
          </div>
        </div>
      </section>

      {/* 3 Core Learning Pillars */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            එකම තැනකින් සියල්ල ප්‍රායෝගිකව ඉගෙනගන්න
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            වීඩියෝ පැය ගණන් නොබලා, සරල උදාහරණ සහ සජීවී පුහුණු මෙවලම් වලින් ඔබේ වේගයට ඉගෙනගන්න.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            type="button"
            onClick={onOpenLessons}
            className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden hover:border-emerald-500/50 transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={globalMarketsImg}
                alt="ගෝලීය මූල්‍ය වෙළඳපොළ"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackTitle="මූලික පාඩම්"
              />
            </div>
            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="w-3.5 h-3.5" />
                  පාඩම් මාලාව
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">මුල සිටම සරල සිංහලෙන්</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Trading, Broker, Pip, Lot Size, Candles, Indicators සහ Psychology හැමදේම එදිනෙදා උදාහරණ එක්ක.
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenSimulator}
            className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden hover:border-emerald-500/50 transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={candlesImg}
                alt="Candlestick ප්‍රස්ථාර පුහුණුව"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackTitle="Demo ට්‍රේඩින්"
              />
            </div>
            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
                  <LineChart className="w-3.5 h-3.5" />
                  Demo සිමියුලේටරය
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">බය නැතුව ප්‍රැක්ටිස් කරන්න</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  EUR/USD, Gold, Bitcoin වල ව්‍යාජ $10,000කින් Buy/Sell, Stop Loss සහ Take Profit අත්හදා බලන්න.
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenCalculators}
            className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] overflow-hidden hover:border-emerald-500/50 transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
              <SafeImage
                src={riskBalanceImg}
                alt="අවදානම් කළමනාකරණය"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackTitle="කැල්කියුලේටර්"
              />
            </div>
            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                  <Calculator className="w-3.5 h-3.5" />
                  Risk කැල්කියුලේටර්
                </p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">ගිණුම ආරක්ෂා කරගන්න</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  නිවැරදි Lot Size, Risk-to-Reward අනුපාතය සහ පාඩු පෙළකින් ගිණුම රැකගන්නා හැටි ගණනය කරන්න.
                </p>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 7-Stage Roadmap List */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              ඔබේ ඉගෙනීමේ ගමන් මග (අදියර 7)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              බිංදුවෙන් පටන් අරන් සම්පූර්ණ Trading Plan එකක් හදාගන්නා තෙක්.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGlossary}
            className="text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Trading ශබ්දකෝෂය බලන්න →
          </button>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {MODULES.map((m) => {
            const count = ALL_LESSONS.filter((l) => l.moduleId === m.id).length;
            return (
              <div
                key={m.id}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono tabular-nums text-sm font-semibold text-emerald-600 dark:text-emerald-400 pt-0.5 shrink-0">
                    {m.number}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {m.title}{' '}
                      <span className="text-xs font-normal text-slate-500 dark:text-slate-400">· {m.englishSubtitle}</span>
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 max-w-2xl leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 sm:text-right shrink-0 pl-8 sm:pl-0">
                  පාඩම් {count} · {m.levelLabel}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Honest Educational Disclaimer */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1628] p-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-2">
          <p>
            <strong className="text-slate-900 dark:text-slate-200 font-semibold">වැදගත් දැනුම්දීම: </strong>
            මෙම app එක සම්පූර්ණයෙන්ම අධ්‍යාපනික අරමුණු සහ පුහුණුව (Paper Trading Practice) සඳහා පමණක් නිර්මාණය කර ඇත. මෙහි කිසිවක් මූල්‍ය උපදෙස් (Financial Advice) නොවේ. කවදාවත් නැති වුණොත් ඔබේ ජීවිතයට බලපාන මුදල් වලින් හෝ ණය වී Trading නොකරන්න.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-500 pt-1">
            නිර්මාණය: <span className="font-medium text-slate-700 dark:text-slate-300">තෙනුජ තෙසත් ඒකනායක පොල්කොටුවේ වලව්වේ</span>
          </p>
        </div>
      </section>
    </div>
  );
};
