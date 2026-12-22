import React, { useMemo, useState } from 'react';
import { DiagramType } from '../types';

interface Props {
  type: DiagramType;
}

const CandlestickBuilder: React.FC = () => {
  const [open, setOpen] = useState(100);
  const [close, setClose] = useState(122);
  const [high, setHigh] = useState(134);
  const [low, setLow] = useState(88);

  const safeHigh = Math.max(high, open, close);
  const safeLow = Math.min(low, open, close);
  const isBull = close >= open;
  const bodyTop = Math.max(open, close);
  const bodyBottom = Math.min(open, close);
  const range = Math.max(10, safeHigh - safeLow);

  const toY = (val: number) => 22 + ((145 - val) / 70) * 165;
  const yHigh = toY(safeHigh);
  const yLow = toY(safeLow);
  const yTop = toY(bodyTop);
  const yBot = toY(bodyBottom);
  const bodyHeight = Math.max(4, yBot - yTop);

  const bodySize = Math.abs(close - open);
  const upperWick = safeHigh - bodyTop;
  const lowerWick = bodyBottom - safeLow;

  let candleMeaning = 'Bullish (කොළ) Candle — Buyers ලා දිනුවා!';
  if (bodySize <= 3) {
    candleMeaning = 'Doji වගේ Candle එකක් — Buyers & Sellers සමානයි (තීරණයක් නෑ).';
  } else if (lowerWick > bodySize * 1.8 && upperWick <= bodySize * 0.6) {
    candleMeaning = 'Hammer වගේ හැඩයක් — පහළින් ප්‍රබල Buyer Rejection එකක්!';
  } else if (upperWick > bodySize * 1.8 && lowerWick <= bodySize * 0.6) {
    candleMeaning = 'Shooting Star වගේ හැඩයක් — ඉහළින් ප්‍රබල Seller Rejection එකක්!';
  } else if (!isBull) {
    candleMeaning = 'Bearish (රතු) Candle — Sellers ලා දිනුවා!';
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div className="flex flex-col items-center">
        <svg viewBox="0 0 260 210" className="w-full max-w-[280px] h-auto" role="img" aria-label="Interactive Candlestick">
          {/* Grid lines */}
          {[80, 100, 120, 140].map((v) => (
            <g key={v}>
              <line x1="20" y1={toY(v)} x2="210" y2={toY(v)} stroke="currentColor" strokeOpacity="0.1" strokeDasharray="3 3" />
              <text x="16" y={toY(v) + 4} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
                {v}
              </text>
            </g>
          ))}

          {/* Wick */}
          <line
            x1="115"
            y1={yHigh}
            x2="115"
            y2={yLow}
            stroke={isBull ? '#10b981' : '#f43f5e'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Body */}
          <rect
            x="92"
            y={yTop}
            width="46"
            height={bodyHeight}
            rx="4"
            fill={isBull ? '#10b981' : '#f43f5e'}
          />

          {/* Annotations */}
          <text x="150" y={yHigh + 4} className="fill-slate-500 dark:fill-slate-300 text-[10px] font-mono">
            High {safeHigh}
          </text>
          <text x="150" y={yLow + 4} className="fill-slate-500 dark:fill-slate-300 text-[10px] font-mono">
            Low {safeLow}
          </text>
          <text x="150" y={toY(open) + 4} className="fill-sky-500 text-[10px] font-mono">
            Open {open}
          </text>
          <text x="150" y={toY(close) + 4} className="fill-emerald-500 text-[10px] font-mono">
            Close {close}
          </text>
        </svg>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 text-center">
          <span className={isBull ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-rose-600 dark:text-rose-400 font-semibold'}>
            {isBull ? '▲ ' : '▼ '}
            {candleMeaning}
          </span>
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setOpen(102); setClose(128); setHigh(135); setLow(95); }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Bullish
          </button>
          <button
            type="button"
            onClick={() => { setOpen(126); setClose(100); setHigh(132); setLow(92); }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Bearish
          </button>
          <button
            type="button"
            onClick={() => { setOpen(124); setClose(130); setHigh(132); setLow(86); }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Hammer
          </button>
          <button
            type="button"
            onClick={() => { setOpen(98); setClose(92); setHigh(138); setLow(90); }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Shooting Star
          </button>
          <button
            type="button"
            onClick={() => { setOpen(110); setClose(111); setHigh(132); setLow(88); }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            Doji
          </button>
        </div>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>High (ඉහළම මිල)</span>
            <span className="font-mono tabular-nums">{safeHigh}</span>
          </div>
          <input type="range" min={90} max={142} value={high} onChange={(e) => setHigh(Number(e.target.value))} className="w-full trade-slider" />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Open (ආරම්භක මිල)</span>
            <span className="font-mono tabular-nums">{open}</span>
          </div>
          <input type="range" min={85} max={135} value={open} onChange={(e) => setOpen(Number(e.target.value))} className="w-full trade-slider" />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Close (අවසන් මිල)</span>
            <span className="font-mono tabular-nums">{close}</span>
          </div>
          <input type="range" min={85} max={135} value={close} onChange={(e) => setClose(Number(e.target.value))} className="w-full trade-slider" />
        </label>

        <label className="block space-y-1">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Low (පහළම මිල)</span>
            <span className="font-mono tabular-nums">{safeLow}</span>
          </div>
          <input type="range" min={78} max={125} value={low} onChange={(e) => setLow(Number(e.target.value))} className="w-full trade-slider" />
        </label>

        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          <span>Body: {bodySize}</span>
          <span>Range: {range}</span>
          <span>Wicks: {upperWick}/{lowerWick}</span>
        </div>
      </div>
    </div>
  );
};

const RiskRewardInteractive: React.FC = () => {
  const [rewardMultiple, setRewardMultiple] = useState(2);
  const [winRate, setWinRate] = useState(40);
  const risk = 100;
  const reward = risk * rewardMultiple;
  const breakeven = (1 / (1 + rewardMultiple)) * 100;

  const net10Trades = useMemo(() => {
    const wins = Math.round((winRate / 100) * 10);
    const losses = 10 - wins;
    return wins * reward - losses * risk;
  }, [reward, winRate]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Risk : Reward අනුපාතය</span>
            <span className="font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">1 : {rewardMultiple}</span>
          </div>
          <input
            type="range"
            min={1}
            max={4}
            step={0.5}
            value={rewardMultiple}
            onChange={(e) => setRewardMultiple(Number(e.target.value))}
            className="w-full trade-slider"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Win Rate (දිනන %)</span>
            <span className="font-mono tabular-nums font-semibold text-sky-600 dark:text-sky-400">{winRate}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={80}
            step={10}
            value={winRate}
            onChange={(e) => setWinRate(Number(e.target.value))}
            className="w-full trade-slider"
          />
        </label>
      </div>

      {/* Visual bar */}
      <div className="flex h-12 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 text-xs font-medium">
        <div
          className="bg-rose-500/20 text-rose-700 dark:text-rose-300 flex items-center justify-center px-2 border-r border-slate-200 dark:border-slate-700 font-mono tabular-nums"
          style={{ width: `${(1 / (1 + rewardMultiple)) * 100}%` }}
        >
          Risk $100
        </div>
        <div
          className="bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center px-2 font-mono tabular-nums"
          style={{ width: `${(rewardMultiple / (1 + rewardMultiple)) * 100}%` }}
        >
          Reward ${reward}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800 text-sm">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Breakeven Win Rate</p>
          <p className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{breakeven.toFixed(0)}%</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">ට්‍රේඩ් 10කින් දිනුම්</p>
          <p className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {Math.round(winRate / 10)} / 10
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">ශුද්ධ ප්‍රතිඵලය</p>
          <p
            className={`font-mono tabular-nums font-semibold mt-0.5 ${
              net10Trades >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {net10Trades >= 0 ? `+$${net10Trades} ලාභය` : `-$${Math.abs(net10Trades)} පාඩුව`}
          </p>
        </div>
      </div>
    </div>
  );
};

const LosingStreakInteractive: React.FC = () => {
  const [riskPct, setRiskPct] = useState(2);
  const start = 1000;
  const rows = useMemo(() => {
    const out: { n: number; one: number; user: number; ten: number }[] = [];
    let b1 = start;
    let bu = start;
    let b10 = start;
    for (let i = 1; i <= 10; i++) {
      b1 *= 0.99;
      bu *= 1 - riskPct / 100;
      b10 *= 0.9;
      out.push({ n: i, one: b1, user: bu, ten: b10 });
    }
    return out;
  }, [riskPct]);

  const finalUser = rows[9].user;
  const pctLost = ((start - finalUser) / start) * 100;

  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
          <span>ඔයාගේ Risk % එක තෝරන්න (ට්‍රේඩ් 10ක් පිට පිට පරාද වුණොත්)</span>
          <span className="font-mono tabular-nums font-semibold text-amber-600 dark:text-amber-400">{riskPct}%</span>
        </div>
        <input type="range" min={1} max={15} value={riskPct} onChange={(e) => setRiskPct(Number(e.target.value))} className="w-full trade-slider" />
      </label>

      <div className="space-y-2.5">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">1% Risk (ආරක්ෂිතයි)</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">$904 ඉතුරුයි</span>
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: '90.4%' }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-sky-600 dark:text-sky-400 font-medium">ඔයා තෝරපු {riskPct}% Risk</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">
              ${finalUser.toFixed(0)} ඉතුරුයි (-{pctLost.toFixed(0)}%)
            </span>
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${riskPct <= 2 ? 'bg-sky-500' : riskPct <= 5 ? 'bg-amber-500' : 'bg-rose-500'}`}
              style={{ width: `${Math.max(2, (finalUser / start) * 100)}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-rose-600 dark:text-rose-400 font-medium">10% Risk (අතිශය අවදානම්)</span>
            <span className="font-mono tabular-nums text-slate-700 dark:text-slate-300">$349 ඉතුරුයි (-65%)</span>
          </div>
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-rose-500/70 rounded-full" style={{ width: '34.9%' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const RsiMeterInteractive: React.FC = () => {
  const [rsi, setRsi] = useState(54);
  const status =
    rsi >= 70
      ? { label: 'Overbought (අධිකව මිලදී ගෙන ඇත)', color: 'text-rose-600 dark:text-rose-400', note: 'Resistance එකක් සහ Bearish candle එකක් තිබුණොත් Sell අවස්ථාවක් බලන්න.' }
      : rsi <= 30
      ? { label: 'Oversold (අධිකව විකුණා ඇත)', color: 'text-emerald-600 dark:text-emerald-400', note: 'Support එකක් සහ Bullish candle එකක් තිබුණොත් Buy අවස්ථාවක් බලන්න.' }
      : { label: 'Neutral කලාපය (30 - 70)', color: 'text-sky-600 dark:text-sky-400', note: 'මාකට් එක සාමාන්‍ය ලෙස ගමන් කරයි — Trend එකේ දිශාවටම සැලසුම් කරන්න.' };

  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
          <span>RSI අගය වෙනස් කරලා බලන්න</span>
          <span className={`font-mono tabular-nums font-bold ${status.color}`}>{rsi}</span>
        </div>
        <input type="range" min={5} max={95} value={rsi} onChange={(e) => setRsi(Number(e.target.value))} className="w-full trade-slider" />
      </label>

      <div className="relative h-8 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 flex text-[11px] font-mono">
        <div className="w-[30%] bg-emerald-500/20 flex items-center justify-center text-emerald-700 dark:text-emerald-300">0–30</div>
        <div className="w-[40%] bg-slate-200/60 dark:bg-slate-800/80 flex items-center justify-center text-slate-600 dark:text-slate-400">30–70</div>
        <div className="w-[30%] bg-rose-500/20 flex items-center justify-center text-rose-700 dark:text-rose-300">70–100</div>
        <div
          className="absolute top-0 bottom-0 w-1 bg-slate-900 dark:bg-white transition-all"
          style={{ left: `calc(${rsi}% - 2px)` }}
        />
      </div>

      <div className="text-sm">
        <p className={`font-semibold ${status.color}`}>{status.label}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{status.note}</p>
      </div>
    </div>
  );
};

const StaticSvgCard: React.FC<{ title: string; subtitle: string; children: React.ReactNode }> = ({ title, subtitle, children }) => (
  <div>
    <div className="mb-3">
      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
    </div>
    {children}
  </div>
);

export const InteractiveDiagram: React.FC<Props> = ({ type }) => {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D1628] p-5">
      {type === 'candlestick_builder' && <CandlestickBuilder />}
      {type === 'risk_reward' && <RiskRewardInteractive />}
      {type === 'losing_streak' && <LosingStreakInteractive />}
      {type === 'rsi_meter' && <RsiMeterInteractive />}

      {type === 'investing_vs_trading' && (
        <StaticSvgCard title="Investing vs Trading — කාලය සහ චලනය" subtitle="දිගු කාලීන වර්ධනය සහ කෙටි කාලීන මිල අවස්ථා">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E]">
              <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 mb-2">Investing (අවුරුදු ගණනක්)</p>
              <svg viewBox="0 0 220 75" className="w-full h-auto">
                <polyline fill="none" stroke="#0ea5e9" strokeWidth="2.5" points="5,65 45,58 80,50 115,52 155,32 215,14" />
              </svg>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E]">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">Trading (දවස් / පැය / විනාඩි)</p>
              <svg viewBox="0 0 220 75" className="w-full h-auto">
                <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="5,50 28,28 50,55 76,20 104,48 132,16 158,42 184,18 215,34" />
              </svg>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'market_types' && (
        <StaticSvgCard title="ප්‍රධාන වෙළඳපොළ 4 සැසඳීම" subtitle="වේගය (Volatility) සහ විවෘත කාලය">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            {[
              { name: 'Forex', hours: '24/5', vol: 'මධ්‍යම', note: 'EUR/USD, GBP/USD' },
              { name: 'Gold', hours: '24/5', vol: 'වැඩි', note: 'XAU/USD' },
              { name: 'Stocks', hours: 'වෙළඳ පැය', vol: 'මධ්‍යම', note: 'S&P 500, CSE' },
              { name: 'Crypto', hours: '24/7', vol: 'ඉතා වැඩි', note: 'BTC, ETH' },
            ].map((m) => (
              <div key={m.name} className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E]">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{m.name}</p>
                <p className="font-mono text-emerald-600 dark:text-emerald-400 mt-1">{m.hours}</p>
                <p className="text-slate-500 dark:text-slate-400 mt-1">වේගය: {m.vol}</p>
                <p className="text-slate-400 dark:text-slate-500 mt-0.5">{m.note}</p>
              </div>
            ))}
          </div>
        </StaticSvgCard>
      )}

      {type === 'bid_ask_spread' && (
        <StaticSvgCard title="Bid, Ask සහ Spread දෘශ්‍ය උදාහරණය" subtitle="EUR/USD වලදී මිල දෙක අතර වෙනස">
          <div className="flex flex-col sm:flex-row items-stretch gap-3 text-center">
            <div className="flex-1 p-4 rounded-lg border border-rose-500/30 bg-rose-500/10">
              <p className="text-xs text-rose-600 dark:text-rose-400">▼ Bid Price (Sell මිල)</p>
              <p className="text-xl font-mono tabular-nums font-bold text-slate-900 dark:text-white mt-1">1.08500</p>
            </div>
            <div className="sm:w-32 p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111B2E] flex flex-col justify-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">Spread</p>
              <p className="text-base font-mono tabular-nums font-bold text-amber-600 dark:text-amber-400 mt-1">1.5 pips</p>
            </div>
            <div className="flex-1 p-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10">
              <p className="text-xs text-emerald-600 dark:text-emerald-400">▲ Ask Price (Buy මිල)</p>
              <p className="text-xl font-mono tabular-nums font-bold text-slate-900 dark:text-white mt-1">1.08515</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'pip_lot_leverage' && (
        <StaticSvgCard title="Lot Size අනුව Pip 1ක ආසන්න වටිනාකම (EUR/USD)" subtitle="ආරම්භකයන් 0.01 Micro Lot වලින් ආරම්භ කළ යුතුය">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10">
              <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">Micro Lot · 0.01</p>
              <p className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white mt-1">$0.10 / pip</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">ආරම්භකයන්ට හොඳම</p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111B2E]">
              <p className="text-xs text-sky-600 dark:text-sky-400 font-semibold">Mini Lot · 0.10</p>
              <p className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white mt-1">$1.00 / pip</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">මධ්‍යම ගිණුම් වලට</p>
            </div>
            <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111B2E]">
              <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Standard Lot · 1.00</p>
              <p className="font-mono tabular-nums text-lg font-bold text-slate-900 dark:text-white mt-1">$10.00 / pip</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">විශාල ගිණුම් වලට පමණයි</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'margin_equity' && (
        <StaticSvgCard title="ගිණුමේ අංක සම්බන්ධ වන හැටි" subtitle="Equity = Balance + Open Trade P&L">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-mono tabular-nums">
            <div className="flex-1 min-w-[120px] p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
              <p className="font-sans text-xs text-slate-500">Balance</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">$1,000</p>
            </div>
            <span className="text-slate-400 font-sans text-xs">+</span>
            <div className="flex-1 min-w-[120px] p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
              <p className="font-sans text-xs text-emerald-600 dark:text-emerald-400">Open P&amp;L</p>
              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">+$45</p>
            </div>
            <span className="text-slate-400 font-sans text-xs">=</span>
            <div className="flex-1 min-w-[120px] p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-sky-500/30">
              <p className="font-sans text-xs text-sky-600 dark:text-sky-400">Equity</p>
              <p className="text-lg font-bold text-sky-600 dark:text-sky-400">$1,045</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'order_types' && (
        <StaticSvgCard title="Pending Orders පිහිටන තැන්" subtitle="වත්මන් මිලට (Current Price) සාපේක්ෂව">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 space-y-1">
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">▲ මිල උඩින් තබන Orders</p>
              <p className="text-slate-600 dark:text-slate-300">• <strong>Buy Stop:</strong> Breakout වෙලා උඩට යද්දී Buy වෙන්න.</p>
              <p className="text-slate-600 dark:text-slate-300">• <strong>Sell Limit:</strong> Resistance එකට ආවම Sell වෙන්න.</p>
            </div>
            <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-500/5 space-y-1">
              <p className="font-semibold text-rose-600 dark:text-rose-400">▼ මිල යටින් තබන Orders</p>
              <p className="text-slate-600 dark:text-slate-300">• <strong>Buy Limit:</strong> Support එකට ආවම Buy වෙන්න.</p>
              <p className="text-slate-600 dark:text-slate-300">• <strong>Sell Stop:</strong> Support කඩාගෙන පහළ යද්දී Sell වෙන්න.</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'sl_tp_visual' && (
        <StaticSvgCard title="Buy Trade එකක Entry, SL සහ TP" subtitle="හැම ට්‍රේඩ් එකකම අවදානමට වඩා ලාභ ඉලක්කය වැඩි විය යුතුය">
          <svg viewBox="0 0 420 155" className="w-full h-auto">
            <rect x="60" y="18" width="290" height="62" fill="#10b981" fillOpacity="0.16" rx="4" />
            <rect x="60" y="80" width="290" height="42" fill="#f43f5e" fillOpacity="0.16" rx="4" />
            <line x1="60" y1="18" x2="350" y2="18" stroke="#10b981" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="60" y1="80" x2="350" y2="80" stroke="#0ea5e9" strokeWidth="2" />
            <line x1="60" y1="122" x2="350" y2="122" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 4" />
            <text x="68" y="34" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-semibold">Take Profit (TP) · +$20 (Reward)</text>
            <text x="68" y="74" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-semibold">Entry Price (Buy)</text>
            <text x="68" y="114" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-semibold">Stop Loss (SL) · -$10 (Risk)</text>
            <polyline fill="none" stroke="#94a3b8" strokeWidth="2.5" points="65,105 95,86 125,95 155,70 190,78 235,48 275,58 335,20" />
          </svg>
        </StaticSvgCard>
      )}

      {type === 'chart_types' && (
        <StaticSvgCard title="ප්‍රධාන Chart වර්ග 3" subtitle="එකම මිල චලනය පෙන්වන ආකාර 3ක්">
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
              <svg viewBox="0 0 100 50" className="w-full h-12">
                <polyline fill="none" stroke="#0ea5e9" strokeWidth="2" points="6,40 25,28 45,34 68,14 92,20" />
              </svg>
              <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">Line Chart</p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
              <svg viewBox="0 0 100 50" className="w-full h-12">
                <g stroke="#94a3b8" strokeWidth="2">
                  <line x1="20" y1="15" x2="20" y2="42" /><line x1="15" y1="32" x2="20" y2="32" /><line x1="20" y1="22" x2="25" y2="22" />
                  <line x1="50" y1="10" x2="50" y2="38" /><line x1="45" y1="20" x2="50" y2="20" /><line x1="50" y1="30" x2="55" y2="30" />
                  <line x1="80" y1="8" x2="80" y2="34" /><line x1="75" y1="28" x2="80" y2="28" /><line x1="80" y1="14" x2="85" y2="14" />
                </g>
              </svg>
              <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">Bar Chart</p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/40">
              <svg viewBox="0 0 100 50" className="w-full h-12">
                <line x1="20" y1="12" x2="20" y2="42" stroke="#10b981" strokeWidth="1.5" />
                <rect x="14" y="20" width="12" height="14" fill="#10b981" rx="1" />
                <line x1="50" y1="10" x2="50" y2="40" stroke="#f43f5e" strokeWidth="1.5" />
                <rect x="44" y="18" width="12" height="12" fill="#f43f5e" rx="1" />
                <line x1="80" y1="6" x2="80" y2="34" stroke="#10b981" strokeWidth="1.5" />
                <rect x="74" y="12" width="12" height="16" fill="#10b981" rx="1" />
              </svg>
              <p className="mt-1 font-medium text-emerald-600 dark:text-emerald-400">Candlestick (හොඳම)</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {(type === 'single_patterns' || type === 'combo_patterns') && (
        <StaticSvgCard
          title={type === 'single_patterns' ? 'ප්‍රධාන Single Candlestick රටා 4' : 'ප්‍රබල Combo Candlestick රටා'}
          subtitle="හැමවෙලේම Support / Resistance කලාපයක් ළඟ බලන්න"
        >
          {type === 'single_patterns' ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
              {[
                { name: 'Hammer', tag: '▲ Buy ලකුණ', color: '#10b981', y1: 14, y2: 64, by: 16, bh: 14 },
                { name: 'Shooting Star', tag: '▼ Sell ලකුණ', color: '#f43f5e', y1: 8, y2: 58, by: 42, bh: 14 },
                { name: 'Doji', tag: 'සමානයි / තීරණයක් නෑ', color: '#94a3b8', y1: 10, y2: 60, by: 34, bh: 3 },
                { name: 'Marubozu', tag: 'ප්‍රබල Momentum', color: '#10b981', y1: 12, y2: 58, by: 12, bh: 46 },
              ].map((p) => (
                <div key={p.name} className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
                  <svg viewBox="0 0 60 72" className="w-14 h-16 mx-auto">
                    <line x1="30" y1={p.y1} x2="30" y2={p.y2} stroke={p.color} strokeWidth="2.5" />
                    <rect x="19" y={p.by} width="22" height={p.bh} rx="2" fill={p.color} />
                  </svg>
                  <p className="font-semibold text-slate-900 dark:text-white mt-1">{p.name}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{p.tag}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
                <svg viewBox="0 0 120 70" className="w-28 h-16 mx-auto">
                  <line x1="42" y1="22" x2="42" y2="54" stroke="#f43f5e" strokeWidth="2" />
                  <rect x="33" y="28" width="18" height="20" fill="#f43f5e" rx="2" />
                  <line x1="74" y1="8" x2="74" y2="62" stroke="#10b981" strokeWidth="2" />
                  <rect x="63" y="14" width="22" height="42" fill="#10b981" rx="2" />
                </svg>
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">▲ Bullish Engulfing</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">ලොකු කොළ Candle එක රතු එක ගිලගනී</p>
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-rose-500/30">
                <svg viewBox="0 0 120 70" className="w-28 h-16 mx-auto">
                  <line x1="42" y1="22" x2="42" y2="54" stroke="#10b981" strokeWidth="2" />
                  <rect x="33" y="28" width="18" height="20" fill="#10b981" rx="2" />
                  <line x1="74" y1="8" x2="74" y2="62" stroke="#f43f5e" strokeWidth="2" />
                  <rect x="63" y="14" width="22" height="42" fill="#f43f5e" rx="2" />
                </svg>
                <p className="font-semibold text-rose-600 dark:text-rose-400">▼ Bearish Engulfing</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">ලොකු රතු Candle එක කොළ එක ගිලගනී</p>
              </div>
            </div>
          )}
        </StaticSvgCard>
      )}

      {type === 'market_structure' && (
        <StaticSvgCard title="Uptrend (HH/HL) vs Downtrend (LH/LL)" subtitle="පඩිපෙළක් නගිනවා සහ බහිනවා වගේ">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">▲ Uptrend</p>
              <svg viewBox="0 0 220 90" className="w-full h-20">
                <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="10,80 55,48 90,64 140,26 170,42 210,12" />
                <text x="48" y="42" className="fill-emerald-500 text-[9px] font-mono">HH</text>
                <text x="85" y="76" className="fill-slate-400 text-[9px] font-mono">HL</text>
                <text x="132" y="20" className="fill-emerald-500 text-[9px] font-mono">HH</text>
                <text x="165" y="54" className="fill-slate-400 text-[9px] font-mono">HL</text>
              </svg>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-rose-500/30">
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-1">▼ Downtrend</p>
              <svg viewBox="0 0 220 90" className="w-full h-20">
                <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points="10,14 55,46 90,30 140,68 170,50 210,80" />
                <text x="48" y="58" className="fill-rose-500 text-[9px] font-mono">LL</text>
                <text x="85" y="24" className="fill-slate-400 text-[9px] font-mono">LH</text>
                <text x="132" y="80" className="fill-rose-500 text-[9px] font-mono">LL</text>
                <text x="165" y="44" className="fill-slate-400 text-[9px] font-mono">LH</text>
              </svg>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'support_resistance' && (
        <StaticSvgCard title="Support & Resistance + Role Reversal" subtitle="බෝලයක් බිම සහ සිවිලිම අතර පනින හැටි">
          <svg viewBox="0 0 420 130" className="w-full h-auto">
            <rect x="20" y="34" width="380" height="16" fill="#f43f5e" fillOpacity="0.16" />
            <rect x="20" y="92" width="380" height="16" fill="#10b981" fillOpacity="0.16" />
            <polyline fill="none" stroke="#94a3b8" strokeWidth="2.5" points="25,98 75,42 125,96 175,42 225,94 280,18 320,38 385,12" />
            <text x="28" y="28" className="fill-rose-500 text-[10px] font-semibold">Resistance (සිවිලිම)</text>
            <text x="28" y="122" className="fill-emerald-500 text-[10px] font-semibold">Support (බිම)</text>
            <text x="290" y="56" className="fill-sky-500 text-[10px] font-semibold">Role Reversal (Retest)</text>
          </svg>
        </StaticSvgCard>
      )}

      {type === 'breakout_fakeout' && (
        <StaticSvgCard title="Fakeout vs Real Breakout" subtitle="Wick එක විතරක් නෙවෙයි, Candle Close + Retest බලන්න">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-rose-500/30">
              <p className="font-semibold text-rose-600 dark:text-rose-400 mb-1">Fakeout (උගුල)</p>
              <svg viewBox="0 0 180 75" className="w-full h-16">
                <line x1="10" y1="30" x2="170" y2="30" stroke="#94a3b8" strokeDasharray="4 3" />
                <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points="15,62 55,40 85,10 115,48 165,68" />
              </svg>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
              <p className="font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Real Breakout + Retest</p>
              <svg viewBox="0 0 180 75" className="w-full h-16">
                <line x1="10" y1="45" x2="170" y2="45" stroke="#94a3b8" strokeDasharray="4 3" />
                <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="15,68 60,48 90,22 118,44 165,10" />
              </svg>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'chart_patterns' && (
        <StaticSvgCard title="වැදගත් Chart Patterns" subtitle="Double Top (M) සහ Double Bottom (W)">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-rose-500/30">
              <p className="font-semibold text-rose-600 dark:text-rose-400 mb-1">Double Top ("M") → Sell</p>
              <svg viewBox="0 0 180 75" className="w-full h-16">
                <line x1="10" y1="48" x2="170" y2="48" stroke="#94a3b8" strokeDasharray="4 3" />
                <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points="15,65 50,15 88,46 125,15 162,70" />
              </svg>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
              <p className="font-semibold text-emerald-600 dark:text-emerald-400 mb-1">Double Bottom ("W") → Buy</p>
              <svg viewBox="0 0 180 75" className="w-full h-16">
                <line x1="10" y1="28" x2="170" y2="28" stroke="#94a3b8" strokeDasharray="4 3" />
                <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points="15,12 50,62 88,30 125,62 162,8" />
              </svg>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'moving_average' && (
        <StaticSvgCard title="Moving Average (EMA) Trend මගපෙන්වීම" subtitle="මිල EMA රේඛාවට උඩින් නම් Uptrend">
          <svg viewBox="0 0 400 105" className="w-full h-24">
            <polyline fill="none" stroke="#94a3b8" strokeWidth="2" points="15,82 55,66 95,74 140,48 185,56 230,30 280,42 330,18 385,22" />
            <path d="M15,88 Q120,70 210,50 T385,26" fill="none" stroke="#0ea5e9" strokeWidth="3" />
            <text x="295" y="45" className="fill-sky-500 text-[10px] font-semibold">EMA 50 රේඛාව</text>
          </svg>
        </StaticSvgCard>
      )}

      {type === 'macd_volume' && (
        <StaticSvgCard title="Volume තහවුරු කිරීම" subtitle="විශාල Volume තීරු = සැබෑ මුදල් ගලා ඒම">
          <div className="flex items-end gap-2 h-20 pt-2">
            {[25, 32, 22, 38, 88, 72, 40, 30, 52, 95, 65, 35].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t ${h > 70 ? 'bg-emerald-500' : 'bg-slate-400/50'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </StaticSvgCard>
      )}

      {type === 'news_impact' && (
        <StaticSvgCard title="High-Impact News Spike එකක්" subtitle="NFP / CPI / FED වෙලාවට මිල ක්ෂණිකව දෙපැත්තටම පනියි">
          <svg viewBox="0 0 400 90" className="w-full h-20">
            <polyline fill="none" stroke="#f59e0b" strokeWidth="2.5" points="15,50 90,48 150,52 175,10 195,84 225,22 270,46 385,38" />
            <line x1="175" y1="4" x2="175" y2="86" stroke="#f43f5e" strokeDasharray="3 3" />
            <text x="182" y="18" className="fill-rose-500 text-[10px] font-semibold">News වෙලාව</text>
          </svg>
        </StaticSvgCard>
      )}

      {type === 'risk_one_percent' && (
        <StaticSvgCard title="1% Rule බෙදීම ($1,000 ගිණුම)" subtitle="එක ට්‍රේඩ් එකකට උපරිම $10ක් පමණි">
          <div className="grid grid-cols-3 gap-3 text-center text-xs font-mono tabular-nums">
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-emerald-500/30">
              <p className="font-sans text-slate-500">1% (හොඳම)</p>
              <p className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-1">$10 / trade</p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-amber-500/30">
              <p className="font-sans text-slate-500">2% (උපරිම)</p>
              <p className="text-base font-bold text-amber-600 dark:text-amber-400 mt-1">$20 / trade</p>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-rose-500/30">
              <p className="font-sans text-slate-500">10% (අවදානම්!)</p>
              <p className="text-base font-bold text-rose-600 dark:text-rose-400 mt-1">$100 / trade</p>
            </div>
          </div>
        </StaticSvgCard>
      )}

      {type === 'psychology_cycle' && (
        <StaticSvgCard title="ට්‍රේඩර් කෙනෙක්ගේ හැඟීම් චක්‍රය" subtitle="FOMO → Panic → Revenge වළක්වාගන්න">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
            {['සන්සුන් සැලසුම', 'FOMO / ලෝභකම', 'බය / Panic', 'නීතිවලට ආපසු'].map((s, i) => (
              <div key={s} className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
                <p className="font-mono text-slate-400">0{i + 1}</p>
                <p className="font-medium text-slate-800 dark:text-slate-200 mt-1">{s}</p>
              </div>
            ))}
          </div>
        </StaticSvgCard>
      )}

      {type === 'trading_styles' && (
        <StaticSvgCard title="Trading Styles 4 සැසඳීම" subtitle="දවසට වෙන් කරන්න පුළුවන් කාලය අනුව">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { name: 'Scalping', tf: 'M1–M5', stress: 'ඉහළයි' },
              { name: 'Day Trading', tf: 'M15–H1', stress: 'මධ්‍යම' },
              { name: 'Swing Trading', tf: 'H4–D1', stress: 'අඩුයි (හොඳම)' },
              { name: 'Position', tf: 'W1–MN', stress: 'ඉතා අඩුයි' },
            ].map((s) => (
              <div key={s.name} className="p-3 rounded-lg bg-white dark:bg-[#111B2E] border border-slate-200 dark:border-slate-800">
                <p className="font-semibold text-slate-900 dark:text-white">{s.name}</p>
                <p className="font-mono text-sky-600 dark:text-sky-400 mt-1">{s.tf}</p>
                <p className="text-slate-500 dark:text-slate-400 mt-1">ආතතිය: {s.stress}</p>
              </div>
            ))}
          </div>
        </StaticSvgCard>
      )}
    </div>
  );
};
