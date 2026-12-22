import { Candle, MarketConfig, MarketId } from '../types';

export const MARKETS: Record<MarketId, MarketConfig> = {
  EURUSD: {
    id: 'EURUSD',
    name: 'EUR/USD',
    sinhalaName: 'යුරෝ / ඩොලර් (Forex)',
    category: 'Forex',
    startPrice: 1.085,
    decimals: 5,
    volatility: 0.0011,
    pipSize: 0.0001,
    defaultSize: 10000,
    sizeLabel: 'ඒකක (0.1 Lot = 10,000)',
    tip: 'EUR/USD කියන්නේ ලෝකයේ වැඩිපුරම ට්‍රේඩ් වෙන Currency pair එක. Spread අඩු නිසා ආරම්භකයන්ට ප්‍රැක්ටිස් කරන්න හොඳම මාකට් එකක්.',
  },
  XAUUSD: {
    id: 'XAUUSD',
    name: 'XAU/USD',
    sinhalaName: 'රත්‍රන් (Gold)',
    category: 'Commodities',
    startPrice: 2650,
    decimals: 2,
    volatility: 4.8,
    pipSize: 0.1,
    defaultSize: 2,
    sizeLabel: 'අවුන්ස (oz)',
    tip: 'රත්‍රන් (Gold) ඉක්මනින් එහා මෙහා යන (High Volatility) මාකට් එකක්. ඒ නිසා හැමවෙලේම Stop Loss දාලා කුඩා ප්‍රමාණයකින් පුහුණු වෙන්න.',
  },
  BTCUSD: {
    id: 'BTCUSD',
    name: 'BTC/USD',
    sinhalaName: 'Bitcoin (Crypto)',
    category: 'Crypto',
    startPrice: 88500,
    decimals: 0,
    volatility: 420,
    pipSize: 1,
    defaultSize: 0.05,
    sizeLabel: 'BTC ප්‍රමාණය',
    tip: 'Crypto මාකට් එක දවසේ පැය 24ම, සතියේ දවස් 7ම විවෘතයි. නමුත් හදිසියේ 5%-10% එහා මෙහා යන්න පුළුවන් නිසා Risk Management ඉතා වැදගත්.',
  },
  SPX500: {
    id: 'SPX500',
    name: 'S&P 500',
    sinhalaName: 'ඇමරිකානු කොටස් දර්ශකය',
    category: 'Index',
    startPrice: 5920,
    decimals: 1,
    volatility: 11,
    pipSize: 1,
    defaultSize: 1,
    sizeLabel: 'කොන්ත්‍රාත් (Contracts)',
    tip: 'S&P 500 කියන්නේ ඇමරිකාවේ ප්‍රධාන සමාගම් 500ක එකතුවක්. එක සමාගමකට වඩා මේකේ අවදානම බෙදිලා යන නිසා ස්ථාවරව හැසිරෙනවා.',
  },
};

export const MARKET_LIST: MarketConfig[] = [
  MARKETS.EURUSD,
  MARKETS.XAUUSD,
  MARKETS.BTCUSD,
  MARKETS.SPX500,
];

// Simple smooth wave + random drift to generate realistic practice candles
export function generateInitialCandles(market: MarketConfig, count = 65): Candle[] {
  const candles: Candle[] = [];
  let price = market.startPrice * (0.992 + Math.random() * 0.016);
  let trend = (Math.random() - 0.48) * market.volatility * 0.35;
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    if (i % 12 === 0) {
      trend = (Math.random() - 0.49) * market.volatility * 0.45;
    }
    const candle = createNextCandle(price, market, trend, now - (count - i) * 3600000);
    candles.push(candle);
    price = candle.close;
  }
  return candles;
}

export function createNextCandle(
  prevClose: number,
  market: MarketConfig,
  trendBias = 0,
  timestamp = Date.now()
): Candle {
  const open = prevClose;
  const momentum = trendBias + (Math.random() - 0.5) * market.volatility * 1.9;
  const closeRaw = Math.max(market.startPrice * 0.65, open + momentum);
  const bodyTop = Math.max(open, closeRaw);
  const bodyBottom = Math.min(open, closeRaw);
  const upperWick = Math.abs((Math.random() * 0.85 + 0.05) * market.volatility);
  const lowerWick = Math.abs((Math.random() * 0.85 + 0.05) * market.volatility);

  const round = (n: number) => Number(n.toFixed(market.decimals));

  return {
    time: timestamp,
    open: round(open),
    high: round(bodyTop + upperWick),
    low: round(Math.max(market.startPrice * 0.5, bodyBottom - lowerWick)),
    close: round(closeRaw),
    volume: Math.round(45 + Math.random() * 140),
  };
}

export function computeEMA(candles: Candle[], period = 20): (number | null)[] {
  if (candles.length === 0) return [];
  const k = 2 / (period + 1);
  const result: (number | null)[] = [];
  let prev: number | null = null;

  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      result.push(null);
      continue;
    }
    if (prev === null) {
      const slice = candles.slice(i - period + 1, i + 1);
      prev = slice.reduce((acc, c) => acc + c.close, 0) / period;
    } else {
      prev = candles[i].close * k + prev * (1 - k);
    }
    result.push(prev);
  }
  return result;
}

export function computeSupportResistance(candles: Candle[]): { support: number; resistance: number } {
  const slice = candles.slice(-40);
  if (slice.length === 0) return { support: 0, resistance: 0 };
  const lows = slice.map((c) => c.low).sort((a, b) => a - b);
  const highs = slice.map((c) => c.high).sort((a, b) => b - a);
  const pick = Math.min(2, lows.length - 1);
  return {
    support: lows[pick],
    resistance: highs[pick],
  };
}

export function calculateUnrealizedPnl(
  side: 'buy' | 'sell',
  entryPrice: number,
  currentPrice: number,
  size: number
): number {
  const diff = side === 'buy' ? currentPrice - entryPrice : entryPrice - currentPrice;
  return Number((diff * size).toFixed(2));
}

export function formatPrice(price: number, decimals: number): string {
  return price.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatUsd(amount: number): string {
  const abs = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return amount < 0 ? `-$${abs}` : `$${abs}`;
}
