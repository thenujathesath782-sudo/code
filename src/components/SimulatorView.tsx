import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, StepForward, TrendingDown, TrendingUp } from 'lucide-react';
import {
  MARKETS,
  MARKET_LIST,
  calculateUnrealizedPnl,
  computeEMA,
  computeSupportResistance,
  createNextCandle,
  formatPrice,
  formatUsd,
  generateInitialCandles,
} from '../lib/marketSim';
import { Candle, ClosedTrade, DemoAccountState, MarketId, PaperPosition } from '../types';

interface Props {
  account: DemoAccountState;
  onUpdateAccount: (next: DemoAccountState) => void;
  onResetAccount: () => void;
}

export const SimulatorView: React.FC<Props> = ({ account, onUpdateAccount, onResetAccount }) => {
  const [marketId, setMarketId] = useState<MarketId>('EURUSD');
  const market = MARKETS[marketId];

  const [candles, setCandles] = useState<Candle[]>(() => generateInitialCandles(MARKETS.EURUSD, 60));
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(1100);
  const [showEma, setShowEma] = useState(true);
  const [showSR, setShowSR] = useState(true);

  const [sizeInput, setSizeInput] = useState<string>(String(MARKETS.EURUSD.defaultSize));
  const [slDistancePips, setSlDistancePips] = useState<string>('25');
  const [tpDistancePips, setTpDistancePips] = useState<string>('50');
  const [useSlTp, setUseSlTp] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const accountRef = useRef(account);
  accountRef.current = account;

  const trendBiasRef = useRef(0);
  const tickCountRef = useRef(0);

  const switchMarket = (nextId: MarketId) => {
    setIsPlaying(false);
    setMarketId(nextId);
    const cfg = MARKETS[nextId];
    setCandles(generateInitialCandles(cfg, 60));
    setSizeInput(String(cfg.defaultSize));
    if (nextId === 'EURUSD') {
      setSlDistancePips('25');
      setTpDistancePips('50');
    } else if (nextId === 'XAUUSD') {
      setSlDistancePips('120');
      setTpDistancePips('240');
    } else if (nextId === 'BTCUSD') {
      setSlDistancePips('900');
      setTpDistancePips('1800');
    } else {
      setSlDistancePips('25');
      setTpDistancePips('50');
    }
    setFeedback(null);
  };

  const stepCandle = useCallback(() => {
    setCandles((prev) => {
      const last = prev[prev.length - 1];
      tickCountRef.current += 1;
      if (tickCountRef.current % 10 === 0) {
        trendBiasRef.current = (Math.random() - 0.49) * market.volatility * 0.5;
      }
      const next = createNextCandle(last.close, market, trendBiasRef.current, last.time + 3600000);

      // Check SL / TP triggers for active market positions
      const currAcc = accountRef.current;
      const remaining: PaperPosition[] = [];
      const newlyClosed: ClosedTrade[] = [];
      let balanceDelta = 0;

      for (const pos of currAcc.positions) {
        if (pos.marketId !== marketId) {
          remaining.push(pos);
          continue;
        }
        let exitPrice: number | null = null;
        let reason: ClosedTrade['reason'] | null = null;

        if (pos.side === 'buy') {
          if (pos.stopLoss !== null && next.low <= pos.stopLoss) {
            exitPrice = pos.stopLoss;
            reason = 'Stop Loss';
          } else if (pos.takeProfit !== null && next.high >= pos.takeProfit) {
            exitPrice = pos.takeProfit;
            reason = 'Take Profit';
          }
        } else {
          if (pos.stopLoss !== null && next.high >= pos.stopLoss) {
            exitPrice = pos.stopLoss;
            reason = 'Stop Loss';
          } else if (pos.takeProfit !== null && next.low <= pos.takeProfit) {
            exitPrice = pos.takeProfit;
            reason = 'Take Profit';
          }
        }

        if (exitPrice !== null && reason !== null) {
          const pnl = calculateUnrealizedPnl(pos.side, pos.entryPrice, exitPrice, pos.size);
          balanceDelta += pnl;
          newlyClosed.push({
            id: pos.id,
            marketId: pos.marketId,
            side: pos.side,
            entryPrice: pos.entryPrice,
            exitPrice,
            size: pos.size,
            pnl,
            reason,
            closedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          });
        } else {
          remaining.push(pos);
        }
      }

      if (newlyClosed.length > 0) {
        onUpdateAccount({
          ...currAcc,
          balance: Number((currAcc.balance + balanceDelta).toFixed(2)),
          positions: remaining,
          history: [...newlyClosed, ...currAcc.history].slice(0, 40),
        });
        const first = newlyClosed[0];
        setFeedback(
          first.reason === 'Take Profit'
            ? `Take Profit වැදුණා! ලාභය ${formatUsd(first.pnl)}`
            : `Stop Loss වැදුණා — ඔබව විශාල පාඩුවකින් බේරාගත්තා (${formatUsd(first.pnl)})`
        );
      }

      return [...prev.slice(-59), next];
    });
  }, [market, marketId, onUpdateAccount]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(stepCandle, speedMs);
    return () => window.clearInterval(id);
  }, [isPlaying, speedMs, stepCandle]);

  const currentPrice = candles[candles.length - 1]?.close ?? market.startPrice;
  const emaValues = useMemo(() => computeEMA(candles, 20), [candles]);
  const sr = useMemo(() => computeSupportResistance(candles), [candles]);

  const marketPositions = useMemo(
    () => account.positions.filter((p) => p.marketId === marketId),
    [account.positions, marketId]
  );

  const totalUnrealized = useMemo(() => {
    return account.positions.reduce((acc, p) => {
      const price = p.marketId === marketId ? currentPrice : MARKETS[p.marketId].startPrice;
      return acc + calculateUnrealizedPnl(p.side, p.entryPrice, price, p.size);
    }, 0);
  }, [account.positions, currentPrice, marketId]);

  const equity = account.balance + totalUnrealized;
  const totalNet = equity - account.initialBalance;

  const placeOrder = (side: 'buy' | 'sell') => {
    const size = Number(sizeInput);
    if (!Number.isFinite(size) || size <= 0) {
      setFeedback('කරුණාකර නිවැරදි ප්‍රමාණයක් (Size) ඇතුළත් කරන්න.');
      return;
    }

    const slPips = Number(slDistancePips);
    const tpPips = Number(tpDistancePips);

    let stopLoss: number | null = null;
    let takeProfit: number | null = null;

    if (useSlTp && Number.isFinite(slPips) && slPips > 0) {
      const slOffset = slPips * market.pipSize;
      stopLoss = Number((side === 'buy' ? currentPrice - slOffset : currentPrice + slOffset).toFixed(market.decimals));
    }
    if (useSlTp && Number.isFinite(tpPips) && tpPips > 0) {
      const tpOffset = tpPips * market.pipSize;
      takeProfit = Number((side === 'buy' ? currentPrice + tpOffset : currentPrice - tpOffset).toFixed(market.decimals));
    }

    const newPos: PaperPosition = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      marketId,
      side,
      entryPrice: currentPrice,
      size,
      stopLoss,
      takeProfit,
      openedAt: Date.now(),
    };

    onUpdateAccount({
      ...account,
      positions: [newPos, ...account.positions],
    });
    setFeedback(
      `${side === 'buy' ? 'BUY (Long)' : 'SELL (Short)'} ට්‍රේඩ් එක ${formatPrice(currentPrice, market.decimals)} මිලට විවෘත කළා.`
    );
  };

  const closePosition = (pos: PaperPosition) => {
    const exitPrice = pos.marketId === marketId ? currentPrice : MARKETS[pos.marketId].startPrice;
    const pnl = calculateUnrealizedPnl(pos.side, pos.entryPrice, exitPrice, pos.size);
    const closed: ClosedTrade = {
      id: pos.id,
      marketId: pos.marketId,
      side: pos.side,
      entryPrice: pos.entryPrice,
      exitPrice,
      size: pos.size,
      pnl,
      reason: 'Manual',
      closedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };

    onUpdateAccount({
      ...account,
      balance: Number((account.balance + pnl).toFixed(2)),
      positions: account.positions.filter((p) => p.id !== pos.id),
      history: [closed, ...account.history].slice(0, 40),
    });
    setFeedback(`ට්‍රේඩ් එක වැසුවා: ${pnl >= 0 ? 'ලාභය' : 'පාඩුව'} ${formatUsd(pnl)}`);
  };

  // Chart math
  const chartW = 760;
  const chartH = 340;
  const padL = 16;
  const padR = 72;
  const padT = 20;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const { minPrice, maxPrice } = useMemo(() => {
    let min = Math.min(...candles.map((c) => c.low));
    let max = Math.max(...candles.map((c) => c.high));
    for (const pos of marketPositions) {
      min = Math.min(min, pos.entryPrice, pos.stopLoss ?? min, pos.takeProfit ?? min);
      max = Math.max(max, pos.entryPrice, pos.stopLoss ?? max, pos.takeProfit ?? max);
    }
    const pad = (max - min) * 0.1 || market.volatility;
    return { minPrice: min - pad, maxPrice: max + pad };
  }, [candles, marketPositions, market.volatility]);

  const toY = (price: number) => padT + ((maxPrice - price) / (maxPrice - minPrice)) * innerH;
  const candleSlot = innerW / Math.max(1, candles.length);
  const candleBodyW = Math.max(3, candleSlot * 0.62);

  const emaPath = useMemo(() => {
    const pts: string[] = [];
    emaValues.forEach((val, i) => {
      if (val === null) return;
      const x = padL + i * candleSlot + candleSlot / 2;
      const y = toY(val);
      pts.push(`${pts.length === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    });
    return pts.join(' ');
  }, [emaValues, candleSlot, maxPrice, minPrice]);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-6">
      {/* Header row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            පුහුණු Demo ගිණුම · සැබෑ මුදල් අවදානමක් නැත
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            Demo ට්‍රේඩින් සිමියුලේටරය
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            ව්‍යාජ $10,000කින් Buy, Sell, Stop Loss සහ Take Profit බය නැතුව ප්‍රැක්ටිස් කරන්න.
          </p>
        </div>

        {/* Account metrics strip */}
        <div className="flex flex-wrap items-center gap-6 text-sm font-mono tabular-nums">
          <div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400">Balance</p>
            <p className="font-semibold text-slate-900 dark:text-white">{formatUsd(account.balance)}</p>
          </div>
          <div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400">Equity</p>
            <p className="font-semibold text-slate-900 dark:text-white">{formatUsd(equity)}</p>
          </div>
          <div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400">ශුද්ධ ලාභ / පාඩුව</p>
            <p className={`font-semibold ${totalNet >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {totalNet >= 0 ? '+' : ''}{formatUsd(totalNet)}
            </p>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 font-sans text-xs px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          ) : (
            <div className="flex items-center gap-2 font-sans">
              <button
                type="button"
                onClick={() => {
                  onResetAccount();
                  setConfirmReset(false);
                  setFeedback('Demo ගිණුම නැවත $10,000කට සකස් කළා.');
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-rose-600 text-white font-medium whitespace-nowrap"
              >
                තහවුරු කරන්න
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
      </div>

      {/* Market Selector & Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {MARKET_LIST.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMarket(m.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                marketId === m.id
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] text-slate-700 dark:text-slate-300 hover:border-emerald-400/60'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEma((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap ${
              showEma
                ? 'border-sky-500/60 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
            }`}
          >
            EMA 20
          </button>
          <button
            type="button"
            onClick={() => setShowSR((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap ${
              showSR
                ? 'border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
            }`}
          >
            S/R Levels
          </button>
          <button
            type="button"
            onClick={stepCandle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <StepForward className="w-3.5 h-3.5" />
            ඊළඟ Candle
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 whitespace-nowrap"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'නවත්වන්න' : 'Play'}
          </button>
          <select
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            aria-label="Chart speed"
            className="px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111B2E] text-slate-700 dark:text-slate-200"
          >
            <option value={1500}>1x</option>
            <option value={800}>2x</option>
            <option value={380}>4x</option>
          </select>
        </div>
      </div>

      {/* Main 2-column stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Candlestick Chart */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1628] p-4 overflow-hidden">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {market.name}{' '}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">· {market.sinhalaName}</span>
                </h2>
              </div>
              <div className="text-right font-mono tabular-nums">
                <span className="text-lg font-bold text-slate-900 dark:text-white">
                  {formatPrice(currentPrice, market.decimals)}
                </span>
              </div>
            </div>

            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto block select-none" role="img" aria-label="Practice Candlestick Chart">
              {/* Horizontal price grid */}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const p = maxPrice - t * (maxPrice - minPrice);
                const y = toY(p);
                return (
                  <g key={t}>
                    <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
                    <text x={chartW - padR + 8} y={y + 4} className="fill-slate-400 text-[10px] font-mono">
                      {formatPrice(p, market.decimals)}
                    </text>
                  </g>
                );
              })}

              {/* Support / Resistance guide lines */}
              {showSR && (
                <>
                  <line x1={padL} y1={toY(sr.resistance)} x2={chartW - padR} y2={toY(sr.resistance)} stroke="#f59e0b" strokeOpacity="0.6" strokeDasharray="5 4" strokeWidth="1.5" />
                  <text x={padL + 4} y={toY(sr.resistance) - 5} className="fill-amber-500 text-[10px] font-mono">
                    Resistance
                  </text>
                  <line x1={padL} y1={toY(sr.support)} x2={chartW - padR} y2={toY(sr.support)} stroke="#10b981" strokeOpacity="0.6" strokeDasharray="5 4" strokeWidth="1.5" />
                  <text x={padL + 4} y={toY(sr.support) + 12} className="fill-emerald-500 text-[10px] font-mono">
                    Support
                  </text>
                </>
              )}

              {/* Active positions entry / SL / TP */}
              {marketPositions.map((pos) => (
                <g key={pos.id}>
                  <line x1={padL} y1={toY(pos.entryPrice)} x2={chartW - padR} y2={toY(pos.entryPrice)} stroke="#0ea5e9" strokeWidth="1.5" />
                  <text x={padL + 6} y={toY(pos.entryPrice) - 4} className="fill-sky-400 text-[10px] font-mono">
                    {pos.side === 'buy' ? 'BUY' : 'SELL'} @ {formatPrice(pos.entryPrice, market.decimals)}
                  </text>
                  {pos.stopLoss !== null && (
                    <line x1={padL} y1={toY(pos.stopLoss)} x2={chartW - padR} y2={toY(pos.stopLoss)} stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 3" />
                  )}
                  {pos.takeProfit !== null && (
                    <line x1={padL} y1={toY(pos.takeProfit)} x2={chartW - padR} y2={toY(pos.takeProfit)} stroke="#10b981" strokeWidth="1.2" strokeDasharray="4 3" />
                  )}
                </g>
              ))}

              {/* Candles */}
              {candles.map((c, idx) => {
                const cx = padL + idx * candleSlot + candleSlot / 2;
                const isBull = c.close >= c.open;
                const color = isBull ? '#10b981' : '#f43f5e';
                const top = toY(Math.max(c.open, c.close));
                const bot = toY(Math.min(c.open, c.close));
                const h = Math.max(2, bot - top);

                return (
                  <g key={c.time}>
                    <line x1={cx} y1={toY(c.high)} x2={cx} y2={toY(c.low)} stroke={color} strokeWidth="1.3" />
                    <rect x={cx - candleBodyW / 2} y={top} width={candleBodyW} height={h} fill={color} rx="1" />
                  </g>
                );
              })}

              {/* EMA 20 line */}
              {showEma && emaPath && (
                <path d={emaPath} fill="none" stroke="#0ea5e9" strokeWidth="1.8" strokeOpacity="0.9" />
              )}

              {/* Current price marker */}
              <line x1={padL} y1={toY(currentPrice)} x2={chartW - padR} y2={toY(currentPrice)} stroke="#94a3b8" strokeOpacity="0.45" strokeDasharray="2 2" />
            </svg>
          </div>

          {/* Coaching tip */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#111B2E] p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white font-semibold">පුහුණු ඉඟිය: </strong>
            {market.tip}
          </div>
        </div>

        {/* Right: Order Panel */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">නව ට්‍රේඩ් එකක් දාන්න</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              පුහුණුව සඳහා අවදානම් කළමනාකරණය (SL / TP) භාවිතා කරන්න.
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs text-slate-600 dark:text-slate-300">{market.sizeLabel}</span>
            <input
              type="number"
              min="0.01"
              step="any"
              value={sizeInput}
              onChange={(e) => setSizeInput(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
            />
          </label>

          <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={useSlTp}
              onChange={(e) => setUseSlTp(e.target.checked)}
              className="accent-emerald-600 w-4 h-4"
            />
            Stop Loss &amp; Take Profit ස්වයංක්‍රීයව දාන්න
          </label>

          {useSlTp && (
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs text-rose-600 dark:text-rose-400">Stop Loss (Pips/Pts)</span>
                <input
                  type="number"
                  min="1"
                  value={slDistancePips}
                  onChange={(e) => setSlDistancePips(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs text-emerald-600 dark:text-emerald-400">Take Profit (Pips/Pts)</span>
                <input
                  type="number"
                  min="1"
                  value={tpDistancePips}
                  onChange={(e) => setTpDistancePips(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0D1628] font-mono tabular-nums text-sm text-slate-900 dark:text-white"
                />
              </label>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => placeOrder('buy')}
              className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <TrendingUp className="w-4 h-4" />
              BUY (ඉහළට)
            </button>
            <button
              type="button"
              onClick={() => placeOrder('sell')}
              className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <TrendingDown className="w-4 h-4" />
              SELL (පහළට)
            </button>
          </div>

          {feedback && (
            <p className="text-xs p-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 leading-relaxed">
              {feedback}
            </p>
          )}
        </div>
      </div>

      {/* Open Positions & History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            විවෘත ට්‍රේඩ් ({account.positions.length})
          </h3>
          {account.positions.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
              තවම විවෘත ට්‍රේඩ් නෑ. ඉහළින් BUY හෝ SELL කරලා පුහුණු වෙන්න!
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {account.positions.map((pos) => {
                const livePrice = pos.marketId === marketId ? currentPrice : MARKETS[pos.marketId].startPrice;
                const pnl = calculateUnrealizedPnl(pos.side, pos.entryPrice, livePrice, pos.size);
                const cfg = MARKETS[pos.marketId];
                return (
                  <div key={pos.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {cfg.name} ·{' '}
                        <span className={pos.side === 'buy' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                          {pos.side === 'buy' ? '▲ BUY' : '▼ SELL'}
                        </span>
                      </p>
                      <p className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        Entry {formatPrice(pos.entryPrice, cfg.decimals)}
                        {pos.stopLoss !== null ? ` · SL ${formatPrice(pos.stopLoss, cfg.decimals)}` : ''}
                        {pos.takeProfit !== null ? ` · TP ${formatPrice(pos.takeProfit, cfg.decimals)}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          pnl >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {pnl >= 0 ? '+' : ''}{formatUsd(pnl)}
                      </span>
                      <button
                        type="button"
                        onClick={() => closePosition(pos)}
                        className="px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        වහන්න
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111B2E] p-5 space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            ට්‍රේඩ් ඉතිහාසය — Journal ({account.history.length})
          </h3>
          {account.history.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
              වැසූ ට්‍රේඩ් මෙහි ස්වයංක්‍රීයව සටහන් වෙයි.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto custom-scrollbar pr-1">
              {account.history.map((tr) => (
                <div key={tr.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {MARKETS[tr.marketId].name} · {tr.side === 'buy' ? 'BUY' : 'SELL'} · {tr.reason}
                    </p>
                    <p className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {formatPrice(tr.entryPrice, MARKETS[tr.marketId].decimals)} → {formatPrice(tr.exitPrice, MARKETS[tr.marketId].decimals)} · {tr.closedAt}
                    </p>
                  </div>
                  <span
                    className={`font-mono tabular-nums font-semibold shrink-0 ${
                      tr.pnl >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {tr.pnl >= 0 ? '+' : ''}{formatUsd(tr.pnl)} {tr.pnl >= 0 ? 'ලාභ' : 'පාඩු'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
