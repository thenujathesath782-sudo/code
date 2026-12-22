import { Lesson } from '../types';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: 'l15',
    moduleId: 'm4',
    order: 15,
    title: 'Trendlines, Channels සහ Breakout vs Fakeout',
    subtitle: 'ඇත්ත Breakout එකක් සහ බොරු උගුලක් (Fakeout) වෙන් කරන්නේ කොහොමද?',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'දොරක් තල්ලු කරලා ඇතුළට යනවා වගේ',
    analogyBody:
      'ඔයා දොර ඇරලා ඔළුව විතරක් ඇතුළට දාලා ආපහු එළියට ගියොත් ඒක Fakeout එකක් (Wick එක විතරක් කැඩිලා). මුළු ඇඟම ඇතුළට ගිහින් දොර වැහුවොත් තමයි ඇත්ත Breakout (Candle Close + Retest).',
    diagram: 'breakout_fakeout',
    sections: [
      {
        heading: 'Trendline එකක් අඳින හැටි',
        body: [
          'Uptrend එකකදී Higher Lows (පහළ තුඩු) 2ක් හෝ 3ක් යා කරලා ඇඳපු ඉරක් තමයි Trendline. Downtrend එකකදී Lower Highs (ඉහළ තුඩු) යා කරනවා.',
        ],
      },
      {
        heading: 'Breakout vs Fakeout',
        body: ['ආරම්භකයන් ගොඩක් වෙලාවට Fakeout උගුල් වලට අහු වෙනවා. ආරක්ෂිත ක්‍රමය තමයි:'],
        points: [
          '1. Level එක කඩලා සම්පූර්ණ Candle Body එකක් එළියෙන් Close වෙනකම් ඉන්න.',
          '2. කඩපු Level එකට මිල නැවත පැමිණ පරීක්ෂා කරලා (Retest) හැරෙනකම් ඉන්න.',
          '3. Bullish/Bearish confirmation candle එකක් ලැබුණම විතරක් Entry ගන්න.',
        ],
      },
    ],
    goldenRule: '"Break and Retest" ඉවසීමෙන් බලන් ඉන්න කෙනා Fakeout වලින් 70%ක්ම බේරෙනවා!',
    checklist: [
      'Candle close එකකින් Breakout එක තහවුරු කරන හැටි දන්නවා.',
      'Retest එකට පස්සේ Entry ගන්න එක වඩා ආරක්ෂිත බව තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'Breakout', meaning: 'Level එකක් කඩාගෙන සම්පූර්ණ candle close එකක් සමඟ පිටවීම' },
      { term: 'Fakeout', meaning: 'වික් එකක් පමණක් එළියට ගිහින් නැවත ඇතුළට හැරීම' },
      { term: 'Retest', meaning: 'කඩපු Level එකට නැවත පැමිණ එය තහවුරු කිරීම' },
    ],
    quiz: {
      question: 'Resistance එකක් කඩලා උඩට ගියා කියලා තහවුරු කරගන්න ආරක්ෂිතම ලකුණ මොකක්ද?',
      options: [
        'Wick එක විතරක් ටිකක් උඩට ගියාම',
        'Candle Body එක උඩින් Close වී, නැවත එම මට්ටම Retest කර හැරීම',
        'මිල වේගයෙන් දුවනවා දැක්ක ගමන්',
      ],
      correctIndex: 1,
      explanation: 'Break + Candle Close + Retest ක්‍රමය මගින් Fakeout උගුල් වලින් බේරී ආරක්ෂිත Entry එකක් ගත හැක.',
    },
  },
  {
    id: 'l16',
    moduleId: 'm4',
    order: 16,
    title: 'ප්‍රධාන Chart Patterns',
    subtitle: 'Double Top/Bottom, Head & Shoulders සහ Triangles',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'මාකට් එකේ හුරුපුරුදු අත් අකුරු',
    analogyBody:
      'මිනිස්සුන්ගේ හැඟීම් (බය සහ ලෝභකම) හැමදාම එක වගේ නිසා Chart වල එකම හැඩතල (Patterns) ආයෙ ආයෙත් හැදෙනවා. "M" හැඩයක් (Double Top) නම් දෙපාරක් උත්සාහ කරලත් උඩට යන්න බැරි වුණා කියන එකයි.',
    diagram: 'chart_patterns',
    sections: [
      {
        heading: 'Reversal Patterns (දිශාව හැරෙන රටා)',
        body: ['මේ හැඩතල Trend එකක් අවසානයේ හැදුණාම දිශාව මාරු වෙන්න ඉඩ තියෙනවා:'],
        points: [
          'Double Top ("M"): Resistance එක දෙපාරක් වැදිලා පහළට කැඩෙනවා → Sell ලකුණක්.',
          'Double Bottom ("W"): Support එක දෙපාරක් වැදිලා උඩට කැඩෙනවා → Buy ලකුණක්.',
          'Head & Shoulders: උරහිසක්, උස හිසක්, තව උරහිසක් — ප්‍රබල Bearish හැරවුමක්.',
        ],
      },
      {
        heading: 'Continuation Patterns (ගමන ඉදිරියට යන රටා)',
        body: [
          'Triangles (ත්‍රිකෝණ) සහ Flags හැදෙන්නේ මාකට් එක ටිකක් හුස්ම අරගෙන නැවත පරණ Trend එකටම යන්න සූදානම් වෙනකොටයි.',
        ],
      },
    ],
    goldenRule: 'Pattern එකක් හැදිලා ඉවර වෙන්න කලින් ට්‍රේඩ් කරන්න එපා — Neckline එක කැඩෙනකම් (Breakout) ඉන්න.',
    checklist: [
      'Double Top ("M") සහ Double Bottom ("W") හැඩතල මතකයි.',
      'Neckline එක කියන්නේ Entry තහවුරු කරන මට්ටම බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Double Top (M)', meaning: 'දෙවරක් Resistance හමුවී පහළට හැරෙන රටාව' },
      { term: 'Double Bottom (W)', meaning: 'දෙවරක් Support හමුවී ඉහළට හැරෙන රටාව' },
      { term: 'Neckline', meaning: 'Pattern එකක Breakout එක තීරණය වන මධ්‍ය රේඛාව' },
    ],
    quiz: {
      question: 'Support මට්ටමක් මත "W" හැඩයට හැදෙන Double Bottom pattern එකකින් සාමාන්‍යයෙන් පෙන්වන්නේ මොකක්ද?',
      options: ['මිල ඉහළ යාමේ (Bullish) හැකියාවක්', 'මිල තව පහළ යාමේ ලකුණක්', 'වෙනසක් නෑ'],
      correctIndex: 0,
      explanation: 'Double Bottom ("W") කියන්නේ Support එකෙන් දෙවරක් ප්‍රතික්ෂේප වී Buyers ලා ශක්තිමත් වෙන Bullish ලකුණකි.',
    },
  },

  // ================= MODULE 5: INDICATORS & NEWS =================
  {
    id: 'l17',
    moduleId: 'm5',
    order: 17,
    title: 'Moving Averages (SMA & EMA)',
    subtitle: 'Trend එකේ දිශාව සහ Dynamic Support/Resistance බලන සරලම ක්‍රමය',
    durationMinutes: 5,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'වාහනේ පසුගිය විනාඩි 20 සාමාන්‍ය වේගය',
    analogyBody:
      'ඔයා එක තත්පරයක වේගය බලනවට වඩා පසුගිය Candles 20ක හෝ 50ක සාමාන්‍ය මිල බැලුවම මාකට් එක ඇත්තටම යන්නේ උඩටද පහළටද කියලා හරිම ලස්සනට පේනවා.',
    diagram: 'moving_average',
    sections: [
      {
        heading: 'SMA vs EMA',
        body: ['මේ දෙකෙන් ට්‍රේඩර්ස්ලා වැඩිපුරම පාවිච්චි කරන්නේ EMA (Exponential Moving Average) — ඒක මෑත මිලට වැඩි බරක් දෙන නිසා වේගවත්.'],
        points: [
          'EMA 20: කෙටි කාලීන Trend සහ pullback තැන් බලන්න.',
          'EMA 50: මධ්‍යම කාලීන Trend එක බලන්න.',
          'EMA 200: ප්‍රධාන දිගු කාලීන Trend එක (උඩින් නම් Uptrend, යටින් නම් Downtrend).',
        ],
      },
    ],
    goldenRule: 'Indicators කියන්නේ මිලෙන් පස්සේ යන දේවල් (Lagging). Price Action + S/R එක්ක එකතු කරලා විතරක් පාවිච්චි කරන්න.',
    checklist: [
      'මිල EMA 50/200ට උඩින් නම් Uptrend, යටින් නම් Downtrend බව දන්නවා.',
      'Chart එකේ Indicator 10ක් දාලා පටලවා ගන්නේ නෑ.',
    ],
    keyTerms: [
      { term: 'EMA', meaning: 'මෑත මිලට වැඩි ප්‍රමුඛතාව දෙන Moving Average රේඛාව' },
      { term: 'Dynamic S/R', meaning: 'මිලත් සමඟ ගමන් කරන Support/Resistance මට්ටම්' },
    ],
    quiz: {
      question: 'මිල පැහැදිලිව EMA 200 රේඛාවට උඩින් පවතිනවා නම් ප්‍රධාන Trend එක මොකක්ද?',
      options: ['Downtrend', 'Uptrend (Bullish)', 'මාකට් එක වැහිලා'],
      correctIndex: 1,
      explanation: 'මිල EMA 200ට උඩින් පවතිනවා නම් සාමාන්‍යයෙන් දිගු කාලීන Uptrend එකක් ලෙස සැලකේ.',
    },
  },
  {
    id: 'l18',
    moduleId: 'm5',
    order: 18,
    title: 'RSI (Relative Strength Index)',
    subtitle: 'Overbought (70+), Oversold (30-) සහ Divergence සරලව',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'රබර් පටියක් අදිනවා වගේ',
    analogyBody:
      'රබර් පටියක් ගොඩක් ඈතට ඇද්දම (RSI 70ට උඩින්) ආපහු ටිකක් හැකිලෙන්න ඉඩ තියෙනවා. හැබැයි ප්‍රබල Trend එකකදී රබර් පටිය ටික වෙලාවක් ඇදිලම තියෙන්නත් පුළුවන්!',
    diagram: 'rsi_meter',
    sections: [
      {
        heading: 'RSI කියවන හැටි (0 සිට 100)',
        body: ['ආරම්භකයන් කරන ලොකුම වැරැද්ද: "RSI 70ට ගියා, දැන් අනිවාර්යයෙන් Sell!" කියලා හිතන එක. ඒක එහෙම නෑ.'],
        points: [
          'RSI > 70 (Overbought): මිල ගොඩක් උඩට ගිහින් — නමුත් ප්‍රබල Uptrend එකකදී තවත් උඩ යන්න පුළුවන්!',
          'RSI < 30 (Oversold): මිල ගොඩක් පහළට ගිහින් — Support එකක් ළඟ නම් Buy ලකුණක් විය හැක.',
          'Divergence: මිල අලුත් High එකක් හැදුවත් RSI එක අඩු High එකක් හැදුවොත් = Momentum දුර්වල වෙන ලකුණක්!',
        ],
      },
    ],
    goldenRule: 'RSI 70 දැකලා විතරක් Sell කරන්න එපා. Resistance එකක් + Bearish Candle එකක් + RSI Divergence වගේ තහවුරු කිරීම් 2-3ක් බලන්න.',
    checklist: [
      'Overbought (70+) සහ Oversold (30-) තේරුම් ගත්තා.',
      'RSI Divergence කියන්නේ ප්‍රබල අනතුරු ඇඟවීමක් බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Overbought', meaning: 'මිල අධිකව මිලදී ගෙන ඇති (RSI > 70) කලාපය' },
      { term: 'Oversold', meaning: 'මිල අධිකව විකුණා ඇති (RSI < 30) කලාපය' },
      { term: 'Divergence', meaning: 'මිල සහ Indicator එක විරුද්ධ දිශා පෙන්වීම' },
    ],
    quiz: {
      question: 'RSI එක 75ට ගිය ගමන් කිසිම තහවුරු කිරීමක් නැතිව Sell කිරීම අවදානම් ඇයි?',
      options: [
        'ප්‍රබල Uptrend එකකදී RSI 70ට උඩින් දිගු වෙලාවක් තිබිලා මිල තවත් ඉහළ යන්න පුළුවන් නිසා',
        'RSI එක වැඩ කරන්නේ නැති නිසා',
        'Sell කරන්න බැරි නිසා',
      ],
      correctIndex: 0,
      explanation: 'Strong Uptrend වලදී RSI 70-85 අතර රැඳී තිබිය හැක. ඒ නිසා Price Action confirmation අත්‍යවශ්‍යයි.',
    },
  },
  {
    id: 'l19',
    moduleId: 'm5',
    order: 19,
    title: 'MACD සහ Volume — Momentum තහවුරු කිරීම',
    subtitle: 'ඇත්ත ගමනක්ද නැත්නම් බොරු හුළඟක්ද කියලා හොයාගන්න',
    durationMinutes: 5,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'වාහනේක ස්පීඩෝමීටරය සහ ඉන්ධන',
    analogyBody:
      'Volume කියන්නේ වාහනේ ඉන්ධන! ඉහළට යන Breakout එකක් එක්ක ලොකු Volume තියෙනවා නම් ඒකේ ඇත්තම ශක්තිය තියෙනවා. Volume අඩුයි නම් ඉක්මනින් නවතින්න ඉඩ තියෙනවා.',
    diagram: 'macd_volume',
    sections: [
      {
        heading: 'MACD වලින් බලන දේවල්',
        body: [
          'MACD Line සහ Signal Line එක කපාගෙන යන (Crossover) තැන සහ මැද Histogram තීරු වලින් මිලේ වේගය වැඩි වෙනවාද අඩු වෙනවාද කියලා පේනවා.',
        ],
      },
      {
        heading: 'Volume වැදගත් වෙන්නේ ඇයි?',
        body: [
          'Stocks සහ Crypto වල Volume ඉතාම වැදගත්. විශාල බැංකු සහ ආයෝජකයන් ඇතුළු වෙනකොට Volume spikes පැහැදිලිවම පේනවා.',
        ],
      },
    ],
    goldenRule: 'සරල Chart එකක් තමයි හොඳම Chart එක: Price Action + S/R + උපරිම Indicators 1ක් හෝ 2ක් විතරක් පාවිච්චි කරන්න.',
    checklist: [
      'Volume වැඩි Breakout වඩා විශ්වාසදායක බව දන්නවා.',
      'MACD Histogram මගින් Momentum මනින හැටි තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'Volume', meaning: 'යම් කාලයක් තුළ ගනුදෙනු වූ මුළු ප්‍රමාණය' },
      { term: 'Momentum', meaning: 'මිල ගමන් කරන වේගය සහ ශක්තිය' },
    ],
    quiz: {
      question: 'Resistance එකක් කඩලා ඉහළ යන Breakout එකක් එක්ක ඉතා ඉහළ Volume එකක් තියෙනවා. මෙයින් කියවෙන්නේ මොකක්ද?',
      options: [
        'බොහෝ විට බොරු Breakout එකක්',
        'ගැණුම්කරුවන්ගේ ප්‍රබල සහභාගීත්වය නිසා සැබෑ Breakout එකක් වීමේ ඉඩ වැඩියි',
        'වෙළඳපොළ වසනවා',
      ],
      correctIndex: 1,
      explanation: 'වැඩි Volume එකක් කියන්නේ විශාල පිරිසක් එම දිශාවට මුදල් යොදවන බව — එය Breakout එක තහවුරු කරයි.',
    },
  },
  {
    id: 'l20',
    moduleId: 'm5',
    order: 20,
    title: 'Fundamental Analysis සහ High-Impact News',
    subtitle: 'CPI, Interest Rates සහ NFP වගේ ලෝක පුවත් Chart එකට බලපාන හැටි',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'මුහුදේ කුණාටුවක් එන වෙලාවට ඔරුව පදිනවා වගේ',
    analogyBody:
      'ඔයාගේ Chart විශ්ලේෂණය කොච්චර ලස්සන වුණත්, මහා කුණාටුවක් (ඇමරිකාවේ Interest Rate හෝ NFP news) එන තත්පරයේදී මිල එකපාරට Pips 100ක් එහා මෙහා විසිවෙන්න පුළුවන්!',
    diagram: 'news_impact',
    sections: [
      {
        heading: 'දිනපතා බැලිය යුතු දේ (Economic Calendar)',
        body: ['Trading කරන්න කලින් හැමදාම ForexFactory වගේ Economic Calendar එකක් බලලා "Red Folder" (High Impact) පුවත් තියෙන වෙලාව සටහන් කරගන්න.'],
        points: [
          'Interest Rate Decisions (FOMC/FED): මුදල් ඒකකයක වටිනාකමට ලොකුම බලපෑම.',
          'CPI (උද්ධමනය): භාණ්ඩ මිල ඉහළ යෑමේ ප්‍රතිශතය.',
          'NFP (Non-Farm Payrolls): හැම මාසෙම පළවෙනි සිකුරාදා එන ඇමරිකානු රැකියා වාර්තාව.',
        ],
      },
    ],
    goldenRule: 'ආරම්භකයෙක් විදිහට High-Impact (Red Folder) News එන්න විනාඩි 15කට කලින් සහ පස්සේ Trade දාන්න එපා!',
    checklist: [
      'හැමදාම උදේට Economic Calendar එක බලන්න පුරුදු වෙනවා.',
      'News වෙලාවට Spread එක සහ Slippage වැඩි වෙන බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Economic Calendar', meaning: 'ලෝක ආර්ථික පුවත් නිකුත් වන වේලාවන් පෙන්වන දින දර්ශනය' },
      { term: 'CPI', meaning: 'උද්ධමනය (Inflation) මනින ප්‍රධාන වාර්තාව' },
      { term: 'NFP', meaning: 'ඇමරිකාවේ මාසික රැකියා දත්ත වාර්තාව' },
    ],
    quiz: {
      question: 'ආරම්භක ට්‍රේඩර් කෙනෙක්ට High-Impact News (උදා: NFP) එන වෙලාවට කරන්න හොඳම දේ මොකක්ද?',
      options: [
        'ලොකුම Lot එකෙන් Gamble කරනවා',
        'පුවත නිකුත් වී මාකට් එක සන්සුන් වෙනකම් පැත්තකට වී බලා සිටිනවා',
        'Stop Loss මකලා දානවා',
      ],
      correctIndex: 1,
      explanation: 'News වෙලාවේ අනපේක්ෂිත spikes සහ ඉහළ spreads නිසා ආරම්භකයන් ඒ වෙලාවේ trade නොකර සිටීම ආරක්ෂිතමයි.',
    },
  },

  // ================= MODULE 6: RISK MANAGEMENT =================
  {
    id: 'l21',
    moduleId: 'm6',
    order: 21,
    title: '1% - 2% Rule — ගිණුම විනාශ නොවීමේ රහස',
    subtitle: 'ලෝකයේ හොඳම ට්‍රේඩර්ස්ලා භාවිතා කරන අංක 1 රීතිය',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'එකම කූඩයකට බිත්තර ඔක්කොම දාන්නේ නෑ',
    analogyBody:
      'ඔයාට ට්‍රේඩ් 10ක් පිට පිට පරාජය වුණත්, එක ට්‍රේඩ් එකකට 1% විතරක් risk කළා නම් තවමත් ඔයාගේ ගිණුමේ 90%ක් ඉතුරුයි! 20%ක් risk කළා නම් ට්‍රේඩ් 5න් ඉවරයි.',
    diagram: 'risk_one_percent',
    sections: [
      {
        heading: '1% Rule එක ගණනය කරන විදිහ',
        body: ['හැම ට්‍රේඩ් එකකම SL වැදුණොත් නැති වෙන්න පුළුවන් උපරිම මුදල ඔබේ ගිණුමෙන් 1%ක් හෝ 2%ක් විය යුතුයි:'],
        points: [
          'ගිණුම $100 නම් → 1% = $1.00 උපරිම අවදානම.',
          'ගිණුම $500 නම් → 1% = $5.00 උපරිම අවදානම.',
          'ගිණුම $1,000 නම් → 1% = $10.00 උපරිම අවදානම.',
          'ගිණුම $10,000 නම් → 1% = $100.00 උපරිම අවදානම.',
        ],
      },
    ],
    goldenRule: 'Trading වල ඔයාගේ පළවෙනි රස්සාව සල්ලි හොයන එක නෙවෙයි — තියෙන සල්ලි රැකගන්න එකයි!',
    checklist: [
      'එක ට්‍රේඩ් එකකට 1%–2%ට වඩා risk නොකරන්න පොරොන්දු වෙනවා.',
      'දවසකට උපරිම පාඩු සීමාවක් (Daily Max Loss: 2%-3%) තියාගන්නවා.',
    ],
    keyTerms: [
      { term: '1% Rule', meaning: 'තනි ට්‍රේඩ් එකකදී ගිණුමෙන් 1%කට වඩා අවදානමක් නොගැනීම' },
      { term: 'Capital Preservation', meaning: 'මුල් ප්‍රාග්ධනය ආරක්ෂා කරගැනීම' },
    ],
    quiz: {
      question: 'ඔයාගේ ගිණුමේ $500ක් තියෙනවා. 1% Rule එක අනුව එක ට්‍රේඩ් එකකදී Stop Loss එක වැදුණොත් නැතිවිය හැකි උපරිම මුදල කීයද?',
      options: ['$50', '$5', '$100'],
      correctIndex: 1,
      explanation: '$500 × 1% = $5.00. මේ ක්‍රමයෙන් දිගු පාඩු පෙළක් ආවත් ඔබේ ගිණුම සුරැකී තියෙනවා.',
    },
  },
  {
    id: 'l22',
    moduleId: 'm6',
    order: 22,
    title: 'Risk-to-Reward Ratio (R:R) සහ Win Rate ගණිතය',
    subtitle: '40%ක් දිනලත් ලාභ ලබන්න පුළුවන් රහස මෙන්න!',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'රු. 10ක් දීලා රු. 30ක් දිනන ක්‍රීඩාව',
    analogyBody:
      'හැමවෙලේම දිනන්න ඕන නෑ! ඔයා ට්‍රේඩ් 10ක් දැම්මා. 6ක් පරාද වුණා (-$60). 4ක් දින්නා, එකකින් $30 ගානේ (+$120). අන්තිමේදී ඔයාට +$60ක ශුද්ධ ලාභයක්!',
    diagram: 'risk_reward',
    sections: [
      {
        heading: 'Win Rate එකට වඩා R:R වැදගත්',
        body: ['අපේ කැල්කියුලේටර් පිටුවට ගිහින් ඔබේම R:R එක ගණනය කරලා බලන්න.'],
        points: [
          '1:1 R:R → ලාභ ලබන්න 50%කට වඩා දිනන්න ඕන.',
          '1:2 R:R → 34%ක් දින්නත් ලාභ/පාඩු සමයි (Breakeven)!',
          '1:3 R:R → 25%ක් දින්නත් ලාභ/පාඩු සමයි!',
        ],
      },
    ],
    goldenRule: 'කවදාවත් $50ක් risk කරලා $10ක් හොයන්න යන්න එපා (Negative R:R). අවම 1:1.5 හෝ 1:2 R:R ඉලක්ක කරන්න.',
    checklist: [
      '1:2 R:R කියන්නේ $1ක් risk කරලා $2ක් target කිරීම බව දන්නවා.',
      'දිනන වාර ගණන (Win Rate) විතරක් වැදගත් නැති බව තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'Risk-to-Reward', meaning: 'පාඩු අවදානමට සාපේක්ෂව ලාභ ඉලක්කයේ අනුපාතය' },
      { term: 'Win Rate', meaning: 'මුළු ට්‍රේඩ් වලින් ලාභ ලැබූ ප්‍රතිශතය' },
      { term: 'Breakeven Win Rate', meaning: 'ලාභත් නැති පාඩුත් නැති මට්ටමේ රැඳීමට අවශ්‍ය අවම Win Rate එක' },
    ],
    quiz: {
      question: 'ඔයා හැම ට්‍රේඩ් එකකම $10 risk කරලා $20 target කරනවා (1:2 R:R). ට්‍රේඩ් 10න් 4ක් දින්නා, 6ක් පැරදුණා. ප්‍රතිඵලය මොකක්ද?',
      options: ['-$20 පාඩුවක්', '+$20 ලාභයක්', '$0 සමානයි'],
      correctIndex: 1,
      explanation: 'දිනුම් 4 × $20 = +$80. පැරදුම් 6 × $10 = -$60. ශුද්ධ ප්‍රතිඵලය = +$20 ලාභයක්!',
    },
  },
  {
    id: 'l23',
    moduleId: 'm6',
    order: 23,
    title: 'Lot Size හරියටම ගණනය කරන පියවර',
    subtitle: 'හිතෙන හිතෙන විදිහට Lot Size නොදා සූත්‍රයෙන් ගණනය කරමු',
    durationMinutes: 5,
    difficulty: 'වැදගත්',
    analogyTitle: 'වතුර බෝතලයක ප්‍රමාණය තෝරනවා වගේ',
    analogyBody:
      'දුර ගමනක් යනකොට (SL දුර වැඩි නම්) ඔයාගේ මුදල ඉතුරු කරගන්න Lot Size එක පොඩි කරනවා. කෙටි ගමනක් නම් (SL දුර අඩු නම්) එකම Risk මුදල තියාගන්න Lot Size එක ටිකක් වැඩි කරන්න පුළුවන්.',
    sections: [
      {
        heading: 'සරල සූත්‍රය (පියවර 3)',
        body: [
          'හැම ට්‍රේඩ් එකකම SL දුර (Pips) වෙනස්. ඒ නිසා හැමදාම එකම Lot Size දැමීම වැරදියි! අපේ Calculators පිටුවේ ඇති Lot Size Calculator එක පාවිච්චි කරලා තත්පර 5න් මේක හොයාගන්න පුළුවන්:',
        ],
        points: [
          '1. ඔයාගේ අවදානම් මුදල හොයන්න: Balance × Risk % (උදා: $1,000 × 1% = $10).',
          '2. Stop Loss දුර Pips වලින් මනින්න (උදා: 20 Pips).',
          '3. EUR/USD වලදී: Lot Size = අවදානම් මුදල ÷ (Pips × 10) = $10 ÷ (20 × 10) = 0.05 Lots.',
        ],
      },
    ],
    goldenRule: 'Stop Loss දුර වැඩි නම් Lot Size එක පොඩි කරන්න. Stop Loss දුර පොඩි නම් Lot Size එක ඊට ගැළපෙන්න තබන්න — හැමවෙලේම Risk $ එක සමානයි!',
    checklist: [
      'අපේ App එකේ Lot Size Calculator එක එක පාරක් පාවිච්චි කරලා බැලුවා.',
      'Lot Size එක තීරණය වෙන්නේ SL දුර සහ Risk % අනුව බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Position Sizing', meaning: 'SL දුර අනුව නිවැරදි Lot ප්‍රමාණය තීරණය කිරීම' },
      { term: 'Pip Value', meaning: '1 pip චලනයකට අදාළ ඩොලර් අගය' },
    ],
    quiz: {
      question: 'ඔයාගේ අවදානම හැමදාම $10යි. ට්‍රේඩ් A එකේ SL = 10 pips, ට්‍රේඩ් B එකේ SL = 20 pips. කොහොමද Lot Size දාන්නේ?',
      options: [
        'දෙකටම එකම Lot Size දානවා',
        'ට්‍රේඩ් B එකට ට්‍රේඩ් A එකෙන් භාගයක් Lot Size දානවා',
        'ට්‍රේඩ් B එකට දෙගුණයක් Lot Size දානවා',
      ],
      correctIndex: 1,
      explanation: 'SL දුර දෙගුණ වුණාම $10 risk එකම තියාගන්න Lot Size එක භාගයකට අඩු කරන්න ඕන.',
    },
  },
  {
    id: 'l24',
    moduleId: 'm6',
    order: 24,
    title: 'Drawdown සහ පාඩු පෙළකින් බේරීම',
    subtitle: '50%ක් නැති වුණොත් ආපහු එන්න 100%ක් දිනන්න ඕන!',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'වළකින් ගොඩ එන ගණිතය',
    analogyBody:
      'ඔයා ළඟ $100ක් තිබුණා. 50%ක් පැරදුණොත් දැන් $50යි. දැන් ආපහු $100ට එන්න 50%ක් නෙවෙයි, 100%ක් ($50ක්) දිනන්න ඕන! ඒ නිසා ලොකු Drawdown වලින් බේරීම අතිශය වැදගත්.',
    diagram: 'losing_streak',
    sections: [
      {
        heading: 'පහළ Interactive රූපය බලන්න',
        body: [
          '1% Risk කරන කෙනෙක්ට පිට පිට ට්‍රේඩ් 10ක් පරාද වුණත් ගිණුමේ $9,043ක් ඉතුරුයි. 10% Risk කරන කෙනෙක්ගේ $3,487යි ඉතුරු! කවුද දිගු ගමනක් යන්නේ?',
        ],
      },
      {
        heading: 'Revenge Trading නවත්වන රීතිය',
        body: [
          'දවසකට පිට පිට ට්‍රේඩ් 2ක් SL වැදුණොත් එදාට පරිගණකය වහලා දාන්න. කෝපයෙන් ට්‍රේඩ් කළොත් තවත් පාඩු වෙනවා මිසක් පරණ පාඩුව ආපහු එන්නේ නෑ.',
        ],
      },
    ],
    goldenRule: 'පිට පිට ට්‍රේඩ් 2ක් පැරදුණොත් එදාට ට්‍රේඩ් කිරීම නවත්වන්න. මාකට් එක හෙටත් තියෙනවා.',
    checklist: [
      'Drawdown Recovery ගණිතය (50% loss = 100% gain needed) තේරුම් ගත්තා.',
      'දෛනික පාඩු සීමාවක් (Daily Loss Limit) තීරණය කළා.',
    ],
    keyTerms: [
      { term: 'Drawdown', meaning: 'ගිණුමේ ඉහළම අගයේ සිට පාඩු නිසා පහළට බැස්ස ප්‍රතිශතය' },
      { term: 'Revenge Trading', meaning: 'පාඩුවක් ආපහු ගන්න කෝපයෙන් ලොකු ට්‍රේඩ් දැමීම' },
    ],
    quiz: {
      question: '$1,000 ගිණුමකින් 50%ක් පාඩු වෙලා $500ට බැස්සොත්, නැවත $1,000ට එන්න කීය ප්‍රතිශතයක ලාභයක් ඕනද?',
      options: ['50%', '100%', '25%'],
      correctIndex: 1,
      explanation: '$500 සිට $1,000 දක්වා යන්න තවත් $500ක් (එනම් 100%ක්) උපයන්න අවශ්‍යයි!',
    },
  },

  // ================= MODULE 7: PSYCHOLOGY & PLAN =================
  {
    id: 'l25',
    moduleId: 'm7',
    order: 25,
    title: 'Trading Psychology — හැඟීම් පාලනය කරන හැටි',
    subtitle: 'Chart එකට වඩා 80%ක් වැදගත් ඔබේ මනසයි',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'හොඳම සතුරා කණ්ණාඩිය ඇතුළේ',
    analogyBody:
      'ලෝකයේ හොඳම Strategy එක දුන්නත් බය, ලෝභකම සහ නොඉවසිලිමත්කම පාලනය කරගන්න බැරි කෙනෙක්ට ස්ථාවර ලාභ ගන්න බෑ. ට්‍රේඩ් කරනකොට ඔයා සටන් කරන්නේ මාකට් එක එක්ක නෙවෙයි, ඔයාගේම හැඟීම් එක්ක.',
    diagram: 'psychology_cycle',
    sections: [
      {
        heading: 'ප්‍රධාන හැඟීම් උගුල් 3',
        body: ['මේ 3 දැකපු ගමන් හඳුනාගන්න පුරුදු වෙන්න:'],
        points: [
          'FOMO (මග හැරෙයි කියන බය): විශාල කොළ candle එකක් දැකලා සැලැස්මක් නැතිව ඉහළම තැනින් Buy කිරීම.',
          'Greed (ලෝභකම): TP එකට ආවමත් ට්‍රේඩ් එක නොවහා තව ලාභ බලාපොරොත්තු වෙලා අන්තිමේදී පාඩුවෙන් වැසීම.',
          'Fear (බය): පොඩි ලාභයක් පෙන්නපු ගමන් හොඳ Setup එකක් කලින්ම වහලා දැමීම.',
        ],
      },
    ],
    goldenRule: 'Trade එකක් දැම්මට පස්සේ හැම තත්පරයකම Chart එක දිහා බලන් ඉන්න එපා. SL/TP දාලා Strategy එකට වැඩේ කරන්න දෙන්න.',
    checklist: [
      'FOMO දැනෙන වෙලාවට ගැඹුරු හුස්මක් අරන් Chart එකෙන් ඉවත් වෙනවා.',
      'එක ට්‍රේඩ් එකක ප්‍රතිඵලය මත මගේ දක්ෂතාව මනින්නේ නෑ.',
    ],
    keyTerms: [
      { term: 'FOMO', meaning: 'අවස්ථාව මග හැරෙයි කියන බයෙන් ඉක්මනින් ට්‍රේඩ් දැමීම' },
      { term: 'Discipline', meaning: 'හැඟීම් නොතකා තමන්ගේම නීති වලට අනුව වැඩ කිරීම' },
    ],
    quiz: {
      question: 'මිල වේගයෙන් ඉහළ ගිහින් තියෙනවා දැකලා, කිසිම සැලැස්මක් නැතිව "මට මේක මග හැරෙයි!" කියලා උඩම තැනින් Buy කරන එකට කියන්නේ මොකක්ද?',
      options: ['Smart Money', 'FOMO', 'Risk Management'],
      correctIndex: 1,
      explanation: 'ඒකට කියන්නේ FOMO (Fear Of Missing Out). ඉවසීමෙන් Pullback එකක් බලා සිටීම වෘත්තීය ක්‍රමයයි.',
    },
  },
  {
    id: 'l26',
    moduleId: 'm7',
    order: 26,
    title: 'Trading Styles: ඔබට ගැළපෙන ක්‍රමය තෝරන්න',
    subtitle: 'Scalping, Day Trading, Swing Trading සහ Position Trading',
    durationMinutes: 5,
    difficulty: 'මූලික',
    analogyTitle: 'රැකියාවක්/පාසලක් කරන කෙනෙක්ට ගැළපෙන විදිහ',
    analogyBody:
      'ඔයා රැකියාවක් කරනවා නම් විනාඩියෙන් විනාඩිය Chart බලන Scalping කරන්න අමාරුයි. ඔයාට ගැළපෙන්නේ හවසට පැය භාගයක් බලලා ට්‍රේඩ් කරන Swing Trading!',
    diagram: 'trading_styles',
    sections: [
      {
        heading: 'ප්‍රධාන Styles 4',
        body: ['ඔබේ කාලය සහ ඉවසීම අනුව හොඳම එක තෝරන්න:'],
        points: [
          'Scalping (M1–M5): තත්පර/විනාඩි ගණන් — ඉහළ stress එකක්, ආරම්භකයන්ට අමාරුයි.',
          'Day Trading (M15–H1): එදාම open කරලා එදාම close කරනවා. පැය 2-3ක් කාලය අවශ්‍යයි.',
          'Swing Trading (H4–D1): දවස් කිහිපයක් තබාගන්නවා. ආරම්භකයන්ට සහ රැකියා කරන අයට හොඳම එක!',
          'Position Trading (W1–MN): සති/මාස ගණන් දිගු කාලීනයි.',
        ],
      },
    ],
    goldenRule: 'ආරම්භකයෙක් විදිහට Swing Trading (H4/D1) වලින් පටන් ගන්න — ආතතිය අඩුයි, Chart පැහැදිලියි, වැරදි අඩුයි.',
    checklist: [
      'මගේ දෛනික කාලයට ගැළපෙන Trading Style එක තෝරාගත්තා.',
    ],
    keyTerms: [
      { term: 'Swing Trading', meaning: 'දවස් කිහිපයක් ට්‍රේඩ් පවත්වාගෙන යන සන්සුන් ක්‍රමය' },
      { term: 'Day Trading', meaning: 'දවසක් තුළ සියලු ට්‍රේඩ් විවෘත කර වසා දැමීම' },
    ],
    quiz: {
      question: 'රැකියාවක් කරන ආරම්භකයෙක්ට වඩාත්ම සුදුසු සහ Stress අඩු Trading Style එක මොකක්ද?',
      options: ['1-Minute Scalping', 'Swing Trading (H4 / D1)', 'High-Leverage News Trading'],
      correctIndex: 1,
      explanation: 'Swing Trading වලදී දවසට පැය භාගයක් පමණ chart පරීක්ෂා කළාම ඇති නිසා ආරම්භකයන්ට වඩාත් සුදුසුයි.',
    },
  },
  {
    id: 'l27',
    moduleId: 'm7',
    order: 27,
    title: 'තමන්ගේම Trading Plan එකක් හදන හැටි',
    subtitle: 'Checklist එකක් නැතිව එකම ට්‍රේඩ් එකක්වත් දාන්න එපා!',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'ගුවන් නියමුවෙක්ගේ Checklist එක',
    analogyBody:
      'අවුරුදු 30ක් පලපුරුදු Pilot කෙනෙක් වුණත් ගුවන් යානය ගුවන්ගත කරන්න කලින් Checklist එක කියවනවා. ට්‍රේඩ් එකක් දාන්න කලිනුත් ඒ වගේම සරල Checklist එකක් ඕන.',
    sections: [
      {
        heading: 'සරල Trading Plan එකක අංග 5',
        body: ['කොළයක හෝ Notebook එකක මේ ටික ලියාගෙන ඉස්සරහින් තියාගන්න:'],
        points: [
          '1. මම ට්‍රේඩ් කරන Pairs (උදා: EUR/USD, XAU/USD පමණයි).',
          '2. මම ට්‍රේඩ් කරන වෙලාව (උදා: සවස 1.30 සිට රාත්‍රී 8.30 දක්වා).',
          '3. මගේ Entry නීති (Trend + Support/Resistance + Candle Confirmation).',
          '4. මගේ Risk නීති (එක ට්‍රේඩ් එකකට උපරිම 1% Risk, අවම 1:2 R:R, දවසට උපරිම 2 ට්‍රේඩ්).',
          '5. High-Impact News තියෙන වෙලාවට මම ට්‍රේඩ් කරන්නේ නෑ.',
        ],
      },
    ],
    goldenRule: 'ඔයාගේ Trading Plan එකේ ලියපු දේවල් ඔක්කොම "Yes" නෙවෙයි නම් ඒ ට්‍රේඩ් එක දාන්න එපා — ඉවසීමෙන් ඊළඟ Setup එක එනකම් ඉන්න.',
    checklist: [
      'මගේම ට්‍රේඩ් කරන Pairs 1-2ක් තෝරාගත්තා.',
      'Pre-Trade Checklist එකක් සකසා ගත්තා.',
    ],
    keyTerms: [
      { term: 'Trading Plan', meaning: 'හැම ට්‍රේඩ් එකක්ම පාලනය කරන ලිඛිත නීති පද්ධතිය' },
      { term: 'Setup', meaning: 'ඔබේ සියලුම Entry නීති සම්පූර්ණ වන අවස්ථාව' },
    ],
    quiz: {
      question: 'ඔයාගේ Trading Plan එකේ නීති 5න් 4ක් හරි, 1ක් අඩුයි. ඔයා කළ යුත්තේ මොකක්ද?',
      options: [
        'කමක් නෑ කියලා Trade එක දානවා',
        'නීති සම්පූර්ණ නොවන නිසා ඒ ට්‍රේඩ් එක මග හැර ඊළඟ හොඳ Setup එක බලනවා',
        'දෙගුණයක් Lot size දානවා',
      ],
      correctIndex: 1,
      explanation: 'වෘත්තීය ට්‍රේඩර්ස්ලා තමන්ගේ සැලැස්මට 100%ක් ගරු කරනවා. "No trade" කියන්නෙත් හොඳ තීරණයක්.',
    },
  },
  {
    id: 'l28',
    moduleId: 'm7',
    order: 28,
    title: 'Trading Journal එක සහ Demo සිට Real ගිණුමට මාරුවීම',
    subtitle: 'අවසන් පාඩම — අනුමානයෙන් නෙවෙයි, දත්ත වලින් දියුණු වෙමු',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'ක්‍රීඩකයෙක් තමන්ගේ තරඟ වීඩියෝව බලනවා වගේ',
    analogyBody:
      'ලෝකයේ හොඳම ක්‍රිකට් ක්‍රීඩකයොත් පැරදුණාට පස්සේ video replay එක බලලා වැරැද්ද හදාගන්නවා. Trading Journal එක කියන්නේ ඔබේ Replay පොත!',
    sections: [
      {
        heading: 'Journal එකේ ලියන්න ඕන දේවල්',
        body: ['අපේ Demo ට්‍රේඩින් පිටුවේ ඔයා දාන හැම ට්‍රේඩ් එකක්ම ස්වයංක්‍රීයව History එකේ සටහන් වෙනවා. සැබෑවටම ට්‍රේඩ් කරද්දී මේ ටිකත් ලියන්න:'],
        points: [
          'දිනය, Pair එක, Buy/Sell, Entry, SL, TP, ලාභ/පාඩුව ($).',
          'Chart එකේ screenshot එකක් (ඇතුළු වුණු හේතුව පෙන්වන්න).',
          'ඒ වෙලාවේ ඔයාගේ හැඟීම (සන්සුන්ද? FOMO ද? කෝපයෙන්ද?).',
          'සතියකට සැරයක් ආපහු බලලා නිතර වෙන වැරදි හදාගන්න.',
        ],
      },
      {
        heading: 'Real Money දාන්න සූදානම්ද? (පරීක්ෂාව)',
        body: [
          'Demo ගිණුමක අවම වශයෙන් මාස 2-3ක් ස්ථාවරව ලාභ ලැබුවා නම් විතරක් — නැති වුණත් ඔබේ ජීවිතයට බලපාන්නේ නැති ඉතා කුඩා මුදලකින් ($20–$50) ආරම්භ කරන්න. කවදාවත් ණය වෙලා Trading කරන්න එපා!',
        ],
      },
    ],
    goldenRule: 'කවදාවත් ණය වෙලා හෝ ජීවත් වෙන්න තියෙන අත්‍යවශ්‍ය මුදල් වලින් Trading කරන්න එපා. අධ්‍යාපනය අවසන් නොවේ — දැන් Demo Simulator එකට ගිහින් පුහුණු වෙන්න!',
    checklist: [
      'හැම Demo ට්‍රේඩ් එකක්ම Journal කරන්න පුරුදු වෙනවා.',
      'Real මුදල් දාන්න කලින් Demo වලින් ස්ථාවර ප්‍රතිඵල ගන්නවා.',
      'ණය වී Trading නොකරන බවට තිරව තීරණය කළා.',
    ],
    keyTerms: [
      { term: 'Trading Journal', meaning: 'සෑම ට්‍රේඩ් එකකම විස්තර සහ හැඟීම් සටහන් කරන පොත' },
      { term: 'Backtesting', meaning: 'පැරණි Chart මත Strategy එකක් පරීක්ෂා කර බැලීම' },
    ],
    quiz: {
      question: 'සැබෑ මුදල් (Real Account) වලට මාරු වීමට පෙර කළ යුතු හොඳම දේ මොකක්ද?',
      options: [
        'ලොකු ණයක් අරගෙන එකපාර ලොකු ගිණුමක් හදනවා',
        'Demo ගිණුමක මාස කිහිපයක් Plan එකට අනුව පුහුණු වී, ස්ථාවර වූ පසු නැති වුණත් දුකක් නැති කුඩා මුදලකින් පටන් ගැනීම',
        'Telegram Signal group එකක් join වෙනවා',
      ],
      correctIndex: 1,
      explanation: 'සුබ පැතුම්! ඔබ දැන් මූලික Trading පාඨමාලාවේ සියලුම පාඩම් අවසන් කළා. දැන් Demo ට්‍රේඩින් පිටුවේ පුහුණු වෙන්න!',
    },
  },
];
