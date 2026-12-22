import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type CalcTab = 'lot' | 'rr' | 'streak' | 'compound';

export const CalculatorsView: React.FC = () => {
  const [tab, setTab] = useState<CalcTab>('lot');

  // 1. Lot Size Calculator state
  const [balance, setBalance] = useState(500);
  const [riskPct, setRiskPct] = useState(1);
  const [slPips, setSlPips] = useState(20);
  const [pair, setPair] = useState<'EURUSD' | 'GBPUSD' | 'USDJPY' | 'XAUUSD'>('EURUSD');

  const pipValuePerStdLot = pair === 'USDJPY' ? 6.6 : pair === 'XAUUSD' ? 10 : 10;
  const riskUsd = (balance * riskPct) / 100;
  const rawLots = slPips > 0 ? riskUsd / (slPips * pipValuePerStdLot) : 0;
  const lots = Math.max(0, rawLots);

  // 2. Risk-to-Reward Calculator state
  const [rrDir, setRrDir] = useState<'buy' | 'sell'>('buy');
  const [entry, setEntry] = useState(1.085);
  const [slPrice, setSlPrice] = useState(1.0825);
  const [tpPrice, setTpPrice] = useState(1.09);

  const rrCalc = useMemo(() => {
    const riskDist = rrDir === 'buy' ? entry - slPrice : slPrice - entry;
    const rewardDist = rrDir === 'buy' ? tpPrice - entry : entry - tpPrice;
    if (riskDist <= 0 || rewardDist <= 0) {
      return { valid: false, ratio: 0, breakeven: 0, riskDist, rewardDist };
    }
    const ratio = rewardDist / riskDist;
    const breakeven = (1 / (1 + ratio)) * 100;
    return { valid: true, ratio, breakeven, riskDist, rewardDist };
  }, [rrDir, entry, slPrice, tpPrice]);

  // 3. Losing Streak state
  const [streakStart, setStreakStart] = useState(1000);
  const [streakRisk, setStreakRisk] = useState(2);
  const streakRows = useMemo(() => {
    const list: { trade: number; b1: number; bUser: number; b10: number }[] = [];
    let b1 = streakStart;
    let bu = streakStart;
    let b10 = streakStart;
    for (let i = 1; i <= 10; i++) {
      b1 *= 0.99;
      bu *= 1 - streakRisk / 100;
      b10 *= 0.9;
      list.push({ trade: i, b1, bUser: bu, b10 });
    }
    return list;
  }, [streakStart, streakRisk]);

  // 4. Compounding state
  const [compStart, setCompStart] = useState(200);
  const [monthlyPct, setMonthlyPct] = useState(5);
  const [months, setMonths] = useState(12);
  const compRows = useMemo(() => {
    const out: { m: number; start: number; profit: number; end: number }[] = [];
    let curr = compStart;
    for (let i = 1; i <= Math.min(24, Math.max(1, months)); i++) {
      const profit = curr * (monthlyPct / 100);
      out.push({ m: i, start: curr, profit, end: curr + profit });
      curr += profit;
    }
    return out;
  }, [compStart, monthlyPct, months]);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 space-y-8">
      <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
          ප්‍රායෝගික ගණිත මෙවලම් · ට්‍රේඩ් එකක් දාන්න කලින් භාවිතා කරන්න
        </p>
        <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Trading කැල්කියුලේටර් එක
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          අනුමානයෙන් Lot Size දාන්නේ නැතුව නිවැරදි අවදානම සහ ලාභ අනුපාතය තත්පර කිහිපයකින් ගණනය කරන්න.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {[
          { id: 'lot' as CalcTab, label: 'Lot Size කැල්කියුලේටරය' },
          { id: 'rr' as CalcTab, label: 'Risk : Reward (R:R)' },
          { id: 'streak' as CalcTab, label: 'පාඩු පෙළ පරීක්ෂාව' },
          { id: 'compound' as CalcTab, label: 'Compounding සැලසුම' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              tab === t.id
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] text-slate-700 dark:text-slate-300 hover:border-emerald-400/60'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. Lot Size */}
      {tab === 'lot' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">ඔබේ තොරතුරු ඇතුළත් කරන්න</h2>
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">ගිණුමේ මුදල (Account Balance USD)</span>
              <input
                type="number"
                min="1"
                value={balance}
                onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>එක ට්‍රේඩ් එකක අවදානම (Risk %)</span>
                <span className="font-mono tabular-nums font-semibold">{riskPct}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10"
                step="0.5"
                value={riskPct}
                onChange={(e) => setRiskPct(Number(e.target.value))}
                className="w-full trade-slider"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">Stop Loss දුර (Pips)</span>
              <input
                type="number"
                min="1"
                value={slPips}
                onChange={(e) => setSlPips(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">Currency / Pair</span>
              <select
                value={pair}
                onChange={(e) => setPair(e.target.value as typeof pair)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] text-sm text-slate-900 dark:text-white"
              >
                <option value="EURUSD">EUR/USD (~$10 / std lot pip)</option>
                <option value="GBPUSD">GBP/USD (~$10 / std lot pip)</option>
                <option value="USDJPY">USD/JPY (~$6.60 / std lot pip)</option>
                <option value="XAUUSD">XAU/USD Gold (~$10 / 0.10 move)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-xl bg-slate-50 dark:bg-[#0D1628] p-5 border border-slate-200 dark:border-slate-800">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">භාවිතා කළ යුතු Lot Size එක</p>
                <p className="text-4xl font-mono tabular-nums font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {lots.toFixed(2)} <span className="text-base font-sans font-normal text-slate-500">Lots</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-sm">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">උපරිම පාඩුව (Risk $)</p>
                  <p className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white mt-0.5">
                    ${riskUsd.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">සම්පූර්ණ ඒකක</p>
                  <p className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white mt-0.5">
                    {Math.round(lots * 100000).toLocaleString('en-US')}
                  </p>
                </div>
              </div>
            </div>

            {riskPct <= 2 ? (
              <div className="flex items-start gap-2.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 p-3.5 rounded-lg leading-relaxed">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>විශිෂ්ටයි! ඔබේ අවදානම {riskPct}% — මේක වෘත්තීය ට්‍රේඩර්ස්ලා අනුගමනය කරන ආරක්ෂිත සීමාවයි.</span>
              </div>
            ) : (
              <div className="flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/30 p-3.5 rounded-lg leading-relaxed">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>පරිස්සම් වෙන්න! {riskPct}%ක් කියන්නේ ඉහළ අවදානමක්. ආරම්භකයන් 1%–2% අතර තබාගැනීම වඩාත් ආරක්ෂිතයි.</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Risk-to-Reward */}
      {tab === 'rr' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6">
          <div className="space-y-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setRrDir('buy');
                  setEntry(1.085);
                  setSlPrice(1.0825);
                  setTpPrice(1.09);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${
                  rrDir === 'buy'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                BUY (Long)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRrDir('sell');
                  setEntry(1.085);
                  setSlPrice(1.0875);
                  setTpPrice(1.08);
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold border ${
                  rrDir === 'sell'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                SELL (Short)
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-xs text-slate-600 dark:text-slate-300">Entry Price</span>
              <input
                type="number"
                step="0.0001"
                value={entry}
                onChange={(e) => setEntry(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-rose-600 dark:text-rose-400">Stop Loss (SL)</span>
              <input
                type="number"
                step="0.0001"
                value={slPrice}
                onChange={(e) => setSlPrice(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-emerald-600 dark:text-emerald-400">Take Profit (TP)</span>
              <input
                type="number"
                step="0.0001"
                value={tpPrice}
                onChange={(e) => setTpPrice(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-[#0D1628] p-5 border border-slate-200 dark:border-slate-800 flex flex-col justify-center space-y-5">
            {rrCalc.valid ? (
              <>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Risk : Reward අනුපාතය</p>
                  <p className="text-4xl font-mono tabular-nums font-bold text-sky-600 dark:text-sky-400 mt-1">
                    1 : {rrCalc.ratio.toFixed(2)}
                  </p>
                </div>

                <div className="flex h-10 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 text-xs font-mono">
                  <div
                    className="bg-rose-500/20 text-rose-700 dark:text-rose-300 flex items-center justify-center"
                    style={{ width: `${(1 / (1 + rrCalc.ratio)) * 100}%` }}
                  >
                    1
                  </div>
                  <div
                    className="bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center"
                    style={{ width: `${(rrCalc.ratio / (1 + rrCalc.ratio)) * 100}%` }}
                  >
                    {rrCalc.ratio.toFixed(1)}
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  මේ අනුපාතයෙන් ලාභ/පාඩු සම (Breakeven) වෙන්න ඔයාට අවශ්‍ය අවම Win Rate එක:{' '}
                  <strong className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                    {rrCalc.breakeven.toFixed(1)}%
                  </strong>
                </p>
              </>
            ) : (
              <p className="text-sm text-rose-600 dark:text-rose-400 leading-relaxed">
                {rrDir === 'buy'
                  ? 'BUY ට්‍රේඩ් එකක Stop Loss එක Entry එකට වඩා පහළින් සහ Take Profit එක Entry එකට වඩා ඉහළින් තිබිය යුතුයි.'
                  : 'SELL ට්‍රේඩ් එකක Stop Loss එක Entry එකට වඩා ඉහළින් සහ Take Profit එක Entry එකට වඩා පහළින් තිබිය යුතුයි.'}
              </p>
            )}
          </div>
        </section>
      )}

      {/* 3. Losing Streak Survival */}
      {tab === 'streak' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">ආරම්භක ගිණුම ($)</span>
              <input
                type="number"
                min="10"
                value={streakStart}
                onChange={(e) => setStreakStart(Math.max(10, Number(e.target.value)))}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span>ඔබේ Risk % එක</span>
                <span className="font-mono tabular-nums font-semibold">{streakRisk}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={streakRisk}
                onChange={(e) => setStreakRisk(Number(e.target.value))}
                className="w-full trade-slider mt-2"
              />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm font-mono tabular-nums">
              <thead className="border-b border-slate-200 dark:border-slate-800 font-sans text-xs text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2.5 pr-4">පිට පිට පාඩුව</th>
                  <th className="py-2.5 pr-4 text-emerald-600 dark:text-emerald-400">1% Risk කළොත්</th>
                  <th className="py-2.5 pr-4 text-sky-600 dark:text-sky-400">ඔබේ {streakRisk}% Risk</th>
                  <th className="py-2.5 text-rose-600 dark:text-rose-400">10% Risk කළොත්</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {streakRows.map((r) => (
                  <tr key={r.trade}>
                    <td className="py-2 pr-4 text-slate-500">#{r.trade}</td>
                    <td className="py-2 pr-4 text-slate-900 dark:text-slate-100">${r.b1.toFixed(0)}</td>
                    <td className="py-2 pr-4 font-semibold text-sky-600 dark:text-sky-400">${r.bUser.toFixed(0)}</td>
                    <td className="py-2 text-rose-600 dark:text-rose-400">${r.b10.toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 4. Realistic Compounding */}
      {tab === 'compound' && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">ආරම්භක මුදල ($)</span>
              <input
                type="number"
                min="10"
                value={compStart}
                onChange={(e) => setCompStart(Math.max(10, Number(e.target.value)))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">මාසික ඉලක්කය (Realistic %)</span>
              <input
                type="number"
                min="1"
                max="15"
                value={monthlyPct}
                onChange={(e) => setMonthlyPct(Math.min(15, Math.max(1, Number(e.target.value))))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-600 dark:text-slate-300">මාස ගණන</span>
              <input
                type="number"
                min="3"
                max="24"
                value={months}
                onChange={(e) => setMonths(Math.min(24, Math.max(3, Number(e.target.value))))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
              />
            </label>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            සටහන: මේක ගණිතමය ආදර්ශයක් පමණයි. සැබෑ මාකට් වල ලාභ හැම මාසෙම එක සමාන නොවන අතර පාඩු මාස ද පැමිණිය හැක.
          </p>

          <div className="overflow-x-auto max-h-72 overflow-y-auto custom-scrollbar">
            <table className="w-full text-left text-xs sm:text-sm font-mono tabular-nums">
              <thead className="border-b border-slate-200 dark:border-slate-800 font-sans text-xs text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2 pr-4">මාසය</th>
                  <th className="py-2 pr-4">ආරම්භය</th>
                  <th className="py-2 pr-4">+{monthlyPct}% වර්ධනය</th>
                  <th className="py-2">අවසානය</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {compRows.map((row) => (
                  <tr key={row.m}>
                    <td className="py-2 pr-4 text-slate-500">මාසය {row.m}</td>
                    <td className="py-2 pr-4">${row.start.toFixed(2)}</td>
                    <td className="py-2 pr-4 text-emerald-600 dark:text-emerald-400">+${row.profit.toFixed(2)}</td>
                    <td className="py-2 font-semibold text-slate-900 dark:text-white">${row.end.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
