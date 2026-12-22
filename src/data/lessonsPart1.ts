import { Lesson } from '../types';

export const LESSONS_PART_1: Lesson[] = [
  // ================= MODULE 1: FOUNDATIONS =================
  {
    id: 'l01',
    moduleId: 'm1',
    order: 1,
    title: 'ට්‍රේඩින් (Trading) කියන්නේ මොකක්ද?',
    subtitle: 'කිසිම දෙයක් නොදන්නා කෙනෙකුට මුල්ම පාඩම — Investing එක්ක වෙනසත් එක්ක',
    durationMinutes: 5,
    difficulty: 'මූලික',
    analogyTitle: 'සරල උදාහරණයකින් බලමු (පොළේ වෙළඳාම)',
    analogyBody:
      'ඔයා අඹ කිලෝ එකක් රු. 200ට අරගෙන, ඉල්ලුම වැඩි වෙලාවක රු. 250ට විකුණනවා නම් ඔයාට රු. 50ක ලාභයක් ලැබෙනවා. අන්න ඒ දේම Online මාකට් එකක මුදල්, රත්‍රන්, කොටස් හෝ Crypto වලින් කරන එකට තමයි Trading කියන්නේ.',
    diagram: 'investing_vs_trading',
    sections: [
      {
        heading: 'Trading vs Investing වෙනස',
        body: [
          'ගොඩක් අය මේ දෙක පටලව ගන්නවා. Investing කියන්නේ හොඳ දෙයක් අරගෙන අවුරුදු 5ක් 10ක් වගේ දිගු කාලයක් තබාගැනීමයි. උදාහරණයක් විදිහට ඉඩමක් හෝ හොඳ සමාගමක කොටස් ගැනීම.',
          'Trading කියන්නේ මිලේ ඉහළ පහළ යෑම් වලින් කෙටි කාලයක් තුළ (විනාඩි, පැය, දවස් හෝ සති) ලාභ ලැබීමට උත්සාහ කිරීමයි.',
        ],
        points: [
          'Investing: දිගු කාලීනයි, අවදානම අඩුයි, දවස පුරා Chart බලන්න ඕන නෑ.',
          'Trading: කෙටි/මධ්‍යම කාලීනයි, වැඩි දැනුමක් සහ Risk Management අත්‍යවශ්‍යයි.',
          'Trading කියන්නේ ඉක්මනින් පොහොසත් වෙන කෙටි මගක් (Lottery එකක්) නෙවෙයි — මේක ඉගෙනගෙන පුහුණු වෙන්න ඕන වෘත්තීය කුසලතාවයක් (Skill).',
        ],
      },
      {
        heading: 'මිල ඉහළ පහළ යන්නේ ඇයි?',
        body: [
          'හැම මාකට් එකක්ම ක්‍රියා කරන්නේ සරල නීතියක් මතයි: Supply & Demand (සැපයුම සහ ඉල්ලුම). ගන්න අය (Buyers) වැඩි නම් මිල ඉහළ යනවා. විකුණන අය (Sellers) වැඩි නම් මිල පහළ යනවා.',
        ],
      },
    ],
    goldenRule: 'මුලින්ම දැනුම සහ පුහුණුව (Skill) ගොඩනගන්න. සැබෑ මුදල් දාන්න කලින් Demo ගිණුමක අවම වශයෙන් මාස කිහිපයක් පුරුදු වෙන්න.',
    checklist: [
      'Trading සහ Investing අතර වෙනස පැහැදිලිව තේරුම් ගත්තා.',
      'Trading කියන්නේ සූදුවක් නොව, සැලැස්මක් ඇතුව කරන ව්‍යාපාරයක් බව මතක තබාගත්තා.',
      'මිල වෙනස් වෙන්නේ Buyers සහ Sellers අතර බලපෑම නිසා බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Trading', meaning: 'මිල වෙනසින් කෙටි/මධ්‍යම කාලීනව ලාභ ලැබීම' },
      { term: 'Investing', meaning: 'දිගු කාලීනව වටිනාකම වැඩිවීමට තබාගැනීම' },
      { term: 'Supply & Demand', meaning: 'සැපයුම (විකුණන්නන්) සහ ඉල්ලුම (ගන්න අය)' },
    ],
    quiz: {
      question: 'Trading සහ Investing අතර ප්‍රධානම වෙනස මොකක්ද?',
      options: [
        'Trading දිගු කාලීනයි, Investing කෙටි කාලීනයි',
        'Trading මිලේ ඉහළ පහළ යෑම් වලින් කෙටි/මධ්‍යම කාලීනව ලාභ ලබන අතර, Investing දිගු කාලීනව තබාගැනීමයි',
        'Trading වලට පාඩු වෙන්නේ නෑ',
      ],
      correctIndex: 1,
      explanation: 'හරි! Trading කියන්නේ කෙටි/මධ්‍යම කාලීන මිල චලනයන් භාවිතා කිරීම. Investing කියන්නේ අවුරුදු ගණනක් තබාගෙන වටිනාකම වැඩි කරගැනීමයි.',
    },
  },
  {
    id: 'l02',
    moduleId: 'm1',
    order: 2,
    title: 'ඔබට ට්‍රේඩ් කරන්න පුළුවන් මාකට් වර්ග',
    subtitle: 'Forex, Crypto, Stocks (කොටස්), සහ Commodities (රත්‍රන්/තෙල්)',
    durationMinutes: 6,
    difficulty: 'මූලික',
    analogyTitle: 'එකම කඩපොළක තියෙන වෙනස් වෙනස් කඩවල්',
    analogyBody:
      'ඔයාට පොළේ එළවළු කඩේ, පළතුරු කඩේ, ඇඳුම් කඩේ තියෙනවා වගේ ලෝක මූල්‍ය වෙළඳපොළෙත් ප්‍රධාන වර්ග 4ක් තියෙනවා. Chart කියවන විදිහ හැම එකේම එක වගේ වුණත් වෙලාවල් සහ වේගය වෙනස්.',
    diagram: 'market_types',
    sections: [
      {
        heading: 'ප්‍රධාන මාකට් 4',
        body: ['ආරම්භකයෙක් විදිහට හැම එකක්ම එකපාර කරන්න යන්න එපා. එකක් තෝරාගෙන හොඳට ඉගෙනගන්න.'],
        points: [
          'Forex (මුදල් ඒකක): EUR/USD, GBP/USD වගේ රටවල මුදල්. සතියේ දින 5, පැය 24ම විවෘතයි. Liquidity ඉතා වැඩියි.',
          'Commodities (භාණ්ඩ): රත්‍රන් (XAU/USD), රිදී, බොරතෙල්. රත්‍රන් වේගයෙන් එහා මෙහා යනවා.',
          'Stocks & Indices (කොටස්): Apple, Tesla හෝ ශ්‍රී ලංකාවේ CSE කොටස් වෙළඳපොළ. S&P 500 වගේ Index ද තියෙනවා.',
          'Crypto (ඩිජිටල් මුදල්): Bitcoin, Ethereum. පැය 24/7 විවෘතයි, නමුත් ඉතාම වේගයෙන් මිල වැඩිවෙන්න සහ වැටෙන්න පුළුවන්.',
        ],
      },
      {
        heading: 'ආරම්භකයෙක්ට මොකක්ද හොඳම?',
        body: [
          'මුලින්ම EUR/USD (Forex) හෝ S&P 500 වගේ ස්ථාවරව හැසිරෙන එක මාකට් එකක් තෝරාගන්න. මාකට් ගොඩකට පැන්නොත් හැසිරීම තේරුම් ගන්න අමාරු වෙනවා.',
        ],
      },
    ],
    goldenRule: 'දහයක් බාගෙට ඉගෙන ගන්නවට වඩා, එකම pair එකක් (උදා: EUR/USD) මාස ගණනක් හොඳට අධ්‍යයනය කරන්න.',
    checklist: [
      'Forex, Stocks, Commodities, Crypto අතර වෙනස හඳුනාගත්තා.',
      'Crypto සහ Gold වල වේගය (Volatility) වැඩි බව තේරුම් ගත්තා.',
      'පුහුණුවීමට මුලින්ම එක මාකට් එකක් තෝරාගන්න තීරණය කළා.',
    ],
    keyTerms: [
      { term: 'Forex', meaning: 'රටවල් අතර මුදල් ඒකක හුවමාරු වෙළඳපොළ (EUR/USD)' },
      { term: 'Volatility', meaning: 'මිල කොච්චර වේගයෙන් ඉහළ පහළ යනවාද යන්න' },
      { term: 'Index (දර්ශකය)', meaning: 'විශාල සමාගම් ගණනක සාමාන්‍ය කොටස් අගය (උදා: S&P 500)' },
    ],
    quiz: {
      question: 'සතියේ දින 7ම පැය 24ම විවෘතව තියෙන මාකට් එක මොකක්ද?',
      options: ['Forex', 'Crypto', 'කොළඹ කොටස් වෙළඳපොළ (CSE)'],
      correctIndex: 1,
      explanation: 'Crypto වෙළඳපොළ සෙනසුරාදා ඉරිදා ඇතුළුව සතියේ දින 7ම පැය 24ම ක්‍රියාත්මක වේ.',
    },
  },
  {
    id: 'l03',
    moduleId: 'm1',
    order: 3,
    title: 'Broker කෙනෙක් කියන්නේ කවුද? (Scams වලින් බේරීම)',
    subtitle: 'ආරක්ෂිතව මුදල් තැන්පත් කරන්න පුළුවන් Platform එකක් තෝරාගන්නා හැටි',
    durationMinutes: 5,
    difficulty: 'වැදගත්',
    analogyTitle: 'බැංකුවක් හරහා ගනුදෙනු කරනවා වගේ',
    analogyBody:
      'ඔයාට කෙළින්ම ලෝක බැංකු එක්ක ගනුදෙනු කරන්න බෑ. ඒ අතරමැදියා විදිහට වැඩ කරන්නේ Broker (තැරැව්කරු). ඔයාගේ සල්ලි තියෙන්නේ Broker ළඟ නිසා, හොඳ නියාමනයක් (Regulation) තියෙන Broker කෙනෙක් තෝරාගැනීම ජීවිතේටම වැදගත්.',
    sections: [
      {
        heading: 'හොඳ Broker කෙනෙක් තෝරන විදිහ',
        body: ['Broker කෙනෙක් තෝරන්න කලින් මේ කරුණු 4 අනිවාර්යයෙන් බලන්න:'],
        points: [
          'Regulation (නියාමනය): FCA (UK), ASIC (Australia), CySEC, හෝ SEC වගේ ප්‍රබල ආයතන වල බලපත්‍ර තියෙනවාද?',
          'Spreads & Fees: Buy/Sell කරනකොට කපන ගාස්තුව සාධාරණද?',
          'Withdrawal පහසුව: ලාභ ගත්තට පස්සේ කරදරයක් නැතුව සල්ලි ආපහු ගන්න පුළුවන්ද?',
          'Demo Account: සල්ලි දාන්නේ නැතුව පුහුණු වෙන්න නොමිලේ Demo ගිණුමක් දෙනවාද?',
        ],
      },
      {
        heading: 'Scams (වංචා) හඳුනාගන්නා රතු ලකුණු!',
        body: ['ලංකාවේ ගොඩක් අය සල්ලි නැති කරගන්නේ Trading නිසා නෙවෙයි, Telegram/WhatsApp වංචාකාරයන් නිසා!'],
        points: [
          '"දවසට $100ක් අනිවාර්යයෙන් දෙනවා" (Guaranteed Profit) කියන හැමෝම වංචාකාරයෝ.',
          'ඔයාගේ Account එක Manage කරලා දෙන්නම් කියලා සල්ලි ඉල්ලන අයට සල්ලි දෙන්න එපා.',
          'නොදන්නා app link හෝ personal bank account වලට deposit කරන්න එපා.',
        ],
      },
    ],
    goldenRule: '"Guaranteed Daily Profit" කියලා කවුරුහරි කිව්වොත් ඒක 100%ක්ම වංචාවක් (Scam).',
    checklist: [
      'Broker ගේ Regulation එක පරීක්ෂා කරන්න දන්නවා.',
      'TradingView (chart බලන්න) සහ MT4/MT5/Broker app (trade දාන්න) වෙනස තේරුම් ගත්තා.',
      'Signal groups වලට හෝ account managers ලට මුදල් නොදීමට තීරණය කළා.',
    ],
    keyTerms: [
      { term: 'Regulation', meaning: 'රජයේ/ජාත්‍යන්තර මූල්‍ය අධිකාරියකින් ලැබුණු නීතිමය අනුමැතිය' },
      { term: 'Demo Account', meaning: 'සැබෑ මුදල් නැතුව ව්‍යාජ මුදල් වලින් පුහුණු වන ගිණුම' },
      { term: 'TradingView', meaning: 'ලෝකයේ ජනප්‍රියම Chart විශ්ලේෂණ (Analysis) වේදිකාව' },
    ],
    quiz: {
      question: 'මේවයින් වංචාවක (Scam) පැහැදිලි ලකුණක් මොකක්ද?',
      options: [
        'Demo account එකක් ලබාදීම',
        '"කිසිම අවදානමක් නෑ, සතියට 50% ලාභය Guaranteed" කියලා පොරොන්දු වීම',
        'Risk Warning එකක් ප්‍රදර්ශනය කිරීම',
      ],
      correctIndex: 1,
      explanation: 'සැබෑ Trading වල අවදානම හැමවෙලේම තියෙනවා. Guaranteed profit පොරොන්දු වෙන හැමෝම වංචාකාරයෝ.',
    },
  },
  {
    id: 'l04',
    moduleId: 'm1',
    order: 4,
    title: 'Buy (Long), Sell (Short), Bid, Ask සහ Spread',
    subtitle: 'මිල ඉහළ යද්දී වගේම පහළ යද්දීත් ලාභ ලබන්නේ කොහොමද?',
    durationMinutes: 6,
    difficulty: 'මූලික',
    analogyTitle: 'රන් කඩේක Buy / Sell මිල දෙක',
    analogyBody:
      'රන් කඩේකට ගියාම "විකුණන මිල" රු. 200,000යි, නමුත් ඔයා ළඟ තියෙන රත්‍රන් "ගන්න මිල" රු. 196,000යි. ඒ අතර රු. 4,000 වෙනස කඩේ ලාභය. Trading වල ඒකට තමයි Spread කියන්නේ.',
    diagram: 'bid_ask_spread',
    sections: [
      {
        heading: 'Buy (Long) සහ Sell (Short)',
        body: [
          'Buy (Long): ඔයාට හිතෙනවා මිල ඉහළ යයි කියලා. අඩු මිලට අරගෙන වැඩි මිලට විකුණලා ලාභ ගන්නවා.',
          'Sell (Short): Trading වල ලස්සනම දේ! මිල පහළ යනවා නම් Broker හරහා ඉහළින් විකුණලා, පහළින් නැවත මිලදී අරන් ඒ වෙනසින් ලාභ ගන්න පුළුවන්.',
        ],
      },
      {
        heading: 'Spread ගැන මතක තියාගන්න',
        body: [
          'ඔයා Trade එකක් දාපු ගමන් පොඩි සෘණ අගයකින් (-$0.20 වගේ) පටන් ගන්නේ Broker ගේ Spread ගාස්තුව නිසයි. මේක සාමාන්‍ය දෙයක්.',
          'News වෙලාවට සහ රෑට මාකට් වහන වෙලාවට Spread එක වැඩි වෙන්න පුළුවන්.',
        ],
      },
    ],
    goldenRule: 'හැමවෙලේම Spread අඩු වෙලාවල් (London/New York Sessions) වලදී ට්‍රේඩ් කරන්න.',
    checklist: [
      'මිල ඉහළ යද්දී Buy ද, පහළ යද්දී Sell ද දාන්න ඕන බව දන්නවා.',
      'Trade එකක් open කළ ගමන් පොඩි පාඩුවක් පෙන්වන්නේ Spread නිසා බව තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'Long (Buy)', meaning: 'මිල ඉහළ යාමෙන් ලාභ ලැබීමට දාන ට්‍රේඩ් එක' },
      { term: 'Short (Sell)', meaning: 'මිල පහළ යාමෙන් ලාභ ලැබීමට දාන ට්‍රේඩ් එක' },
      { term: 'Spread', meaning: 'Ask සහ Bid මිල අතර වෙනස (Broker ගාස්තුව)' },
    ],
    quiz: {
      question: 'EUR/USD මිල ඉදිරියේදී විශාල ලෙස පහළ යයි කියලා ඔයාගේ විශ්ලේෂණය කියනවා. ඔයා දාන්න ඕන මොකක්ද?',
      options: ['Buy (Long)', 'Sell (Short)', 'මුකුත් කරන්න බෑ'],
      correctIndex: 1,
      explanation: 'මිල පහළ යන අවස්ථාවලදී Sell (Short) position එකකින් ලාභ ලබන්න පුළුවන්.',
    },
  },

  // ================= MODULE 2: PLATFORM & MATH =================
  {
    id: 'l05',
    moduleId: 'm2',
    order: 5,
    title: 'Pip, Lot Size සහ Leverage සරලව තේරුම් ගමු',
    subtitle: 'ලොකුම අවුල වෙන මේ වචන 3 අද හැමදාටම පැහැදිලි කරගන්න',
    durationMinutes: 7,
    difficulty: 'වැදගත්',
    analogyTitle: 'වාහනේක වේගය සහ ඇක්සලරේටරය',
    analogyBody:
      'Pip කියන්නේ ගමන් කළ දුර (කිලෝමීටර්). Lot Size කියන්නේ කොච්චර ලොකු බඩු ප්‍රමාණයක් ගෙනියනවාද යන්න. Leverage කියන්නේ කුඩා මුදලකින් ලොකු ප්‍රමාණයක් ඔසවන්න දෙන ජැක් එකක් (Jack).',
    diagram: 'pip_lot_leverage',
    sections: [
      {
        heading: 'Pip කියන්නේ මොකක්ද?',
        body: [
          'Forex වල මිල 1.0850 සිට 1.0851 දක්වා වෙනස් වුණාම ඒකට 1 Pip කියනවා (JPY pairs වල නම් දශම ස්ථාන 2 වැනි ඉලක්කම: 150.20 → 150.21).',
        ],
      },
      {
        heading: 'Lot Size වර්ග 3',
        body: ['ඔයා තෝරන Lot Size එක අනුව එක Pip එකක වටිනාකම (EUR/USD වලදී) මෙහෙමයි:'],
        points: [
          'Micro Lot (0.01) = 1 Pip ≈ $0.10 (ආරම්භකයන්ට හොඳම එක!)',
          'Mini Lot (0.10) = 1 Pip ≈ $1.00',
          'Standard Lot (1.00) = 1 Pip ≈ $10.00 (විශාල ගිණුම් වලට විතරයි)',
        ],
      },
      {
        heading: 'Leverage — දෙපැත්තම කැපෙන කඩුවක්',
        body: [
          'Leverage 1:100 තිබුණොත් ඔයාගේ $100කින් $10,000ක trade එකක් ගන්න පුළුවන්. නමුත් පරිස්සම් වෙන්න: ලාභය 100 ගුණයකින් වැඩි වෙනවා වගේම පාඩුවත් 100 ගුණයකින් වැඩි වෙනවා!',
        ],
      },
    ],
    goldenRule: 'වැඩි Leverage තිබුණත් කවදාවත් ලොකු Lot Size දාන්න එපා. ගිණුම විනාශ වෙන්නේ Leverage නිසා නෙවෙයි, ලොකු Lot Size නිසයි.',
    checklist: [
      '0.01 Micro Lot එකක Pip එකක වටිනාකම ~$0.10 බව මතකයි.',
      'Leverage කියන්නේ Broker දෙන ණය පහසුකමක් බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Pip', meaning: 'මිල වෙනස් වන කුඩාම සම්මත ඒකකය (EUR/USD: 0.0001)' },
      { term: 'Micro Lot (0.01)', meaning: 'ඒකක 1,000 — 1 pip ≈ $0.10' },
      { term: 'Leverage', meaning: 'කුඩා මුදලකින් විශාල trade එකක් ගැනීමේ පහසුකම' },
    ],
    quiz: {
      question: 'EUR/USD වලදී 0.01 (Micro Lot) එකක් දාලා Trade එක 20 Pips ලාභ පැත්තට ගියොත් ආසන්න ලාභය කීයද?',
      options: ['$2.00', '$20.00', '$200.00'],
      correctIndex: 0,
      explanation: '0.01 lot වලදී 1 pip ≈ $0.10 නිසා, 20 pips × $0.10 = $2.00 ලාභයක් ලැබෙනවා.',
    },
  },
  {
    id: 'l06',
    moduleId: 'm2',
    order: 6,
    title: 'Balance, Equity, Margin සහ Free Margin',
    subtitle: 'MT4 / MT5 වගේ Trading platform එකේ පෙන්වන අංක තේරුම් ගමු',
    durationMinutes: 5,
    difficulty: 'මූලික',
    analogyTitle: 'ඔබේ පසුම්බිය සහ ඇප මුදල',
    analogyBody:
      'ඔයා ළඟ රු. 10,000ක් තියෙනවා (Balance). රු. 1,000ක් ඇපයට තියලා (Margin) trade එකක් දැම්මා. තව රු. 9,000ක් ඉතිරිව තියෙනවා (Free Margin). දැන් තියෙන trade එකෙන් රු. 500ක් ලාභ පෙන්වනවා නම් ඔයාගේ සැබෑ වත්කම රු. 10,500යි (Equity).',
    diagram: 'margin_equity',
    sections: [
      {
        heading: 'ප්‍රධාන පද 4',
        body: ['Trading app එක විවෘත කළාම උඩින්ම පෙන්වන මේ අංක 4 හරියට දැනගෙන ඉන්න.'],
        points: [
          'Balance: දැනට වහලා තියෙන ට්‍රේඩ් වලට පස්සේ ගිණුමේ තියෙන මුදල.',
          'Equity: Balance + දැනට යන ට්‍රේඩ් වල ලාභය (හෝ - පාඩුව).',
          'Used Margin: දැනට open කරපු ට්‍රේඩ් වෙනුවෙන් Broker වෙන් කළ මුදල.',
          'Free Margin: තවත් අලුත් ට්‍රේඩ් දාන්න ඉතිරිව තියෙන මුදල.',
        ],
      },
      {
        heading: 'Margin Call සහ Stop Out',
        body: [
          'පාඩුව වැඩි වෙලා Equity එක Margin එකට වඩා ගොඩක් අඩු වුණොත් Broker ඔයාගේ ට්‍රේඩ් ඉබේම වහලා දානවා (Stop Out). Stop Loss පාවිච්චි කරන කෙනෙක්ට කවදාවත් මේක වෙන්නේ නෑ.',
        ],
      },
    ],
    goldenRule: 'Margin එක 100%ට ආසන්න වෙනකම් ලොකු ට්‍රේඩ් දාන්න එපා. Free Margin හැමවෙලේම සුවපහසු මට්ටමක තියාගන්න.',
    checklist: [
      'Balance සහ Equity අතර වෙනස පැහැදිලියි.',
      'Free Margin අඩු වීම අවදානම් ලකුණක් බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Equity', meaning: 'Balance + දැනට පවතින ලාභ/පාඩු (සැබෑ වත්කම)' },
      { term: 'Free Margin', meaning: 'නව ට්‍රේඩ් විවෘත කිරීමට ඉතිරිව ඇති මුදල' },
      { term: 'Stop Out', meaning: 'මුදල් අවසන් වී Broker විසින් ට්‍රේඩ් බලෙන් වසා දැමීම' },
    ],
    quiz: {
      question: 'ඔබේ Balance එක $1,000යි. දැනට විවෘත කරපු ට්‍රේඩ් එකේ -$40ක පාඩුවක් පෙන්වනවා නම් ඔබේ Equity එක කීයද?',
      options: ['$1,040', '$960', '$1,000'],
      correctIndex: 1,
      explanation: 'Equity = Balance + Floating P&L = $1,000 + (-$40) = $960.',
    },
  },
  {
    id: 'l07',
    moduleId: 'm2',
    order: 7,
    title: 'Order වර්ග: Market, Limit සහ Stop Order',
    subtitle: 'හොඳ මිලකට එනකම් බලාගෙන ඉඳලා ස්වයංක්‍රීයව ට්‍රේඩ් දාන හැටි',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'රත්‍රන් බඩු ගන්න පොරොන්දු දෙනවා වගේ',
    analogyBody:
      'කඩේ රු. 200,000ට තියෙන මාලේ දැන්ම ගන්න එක Market Order. "රු. 190,000ට බැස්සොත් මට ගන්න" කියලා කියලා තියෙන එක Buy Limit. "රු. 205,000 කඩලා උඩට ගියොත් ගන්න" කියන එක Buy Stop.',
    diagram: 'order_types',
    sections: [
      {
        heading: 'ප්‍රධාන Order වර්ග 5',
        body: ['හැමවෙලේම Market Order දානවට වඩා Pending Orders පාවිච්චි කළාම තිරය ළඟටම වෙලා ඉන්න ඕන නෑ.'],
        points: [
          'Market Order: දැන් තියෙන මිලටම එවෙලේම Buy / Sell කිරීම.',
          'Buy Limit: දැන් මිලට වඩා පහළින් Support එකකින් මිලදී ගැනීමට.',
          'Sell Limit: දැන් මිලට වඩා ඉහළින් Resistance එකකින් විකිණීමට.',
          'Buy Stop: Resistance එක කඩලා උඩට ගියොත් Buy වෙන්න.',
          'Sell Stop: Support එක කඩලා පහළට ගියොත් Sell වෙන්න.',
        ],
      },
    ],
    goldenRule: 'මිල පසුපස දුවන්න එපා (Don’t chase price). Limit Order එකක් දාලා හොඳ මිල ඔයා ළඟට එනකම් ඉවසීමෙන් ඉන්න.',
    checklist: [
      'Market Order සහ Limit Order අතර වෙනස දන්නවා.',
      'Breakout වලට Stop Orders පාවිච්චි කරන හැටි තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'Market Order', meaning: 'වත්මන් මිලට ක්ෂණිකව විවෘත කරන ට්‍රේඩ් එක' },
      { term: 'Limit Order', meaning: 'වඩා හොඳ මිලකට ආවම විවෘත වන ට්‍රේඩ් එක' },
      { term: 'Stop Order', meaning: 'මට්ටමක් කඩලා ගියාම විවෘත වන breakout ට්‍රේඩ් එක' },
    ],
    quiz: {
      question: 'EUR/USD දැන් තියෙන්නේ 1.0900ට. ඔයාට ඕන මිල 1.0850ට බැස්සම Buy කරන්න. ඔයා දාන්න ඕන Order වර්ගය මොකක්ද?',
      options: ['Buy Limit', 'Buy Stop', 'Sell Limit'],
      correctIndex: 0,
      explanation: 'වත්මන් මිලට වඩා පහළින් Buy කරන්න ඕන නම් Buy Limit Order එකක් පාවිච්චි කරනවා.',
    },
  },
  {
    id: 'l08',
    moduleId: 'm2',
    order: 8,
    title: 'Stop Loss (SL) සහ Take Profit (TP) දාන්නේ ඇයි?',
    subtitle: 'ඔබේ ගිණුම ආරක්ෂා කරන වැදගත්ම ආරක්ෂක පටිය (Seatbelt)',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'වාහනේක Seatbelt සහ ගමනාන්තය',
    analogyBody:
      'ඔයා කොච්චර දක්ෂ රියදුරෙක් වුණත් Seatbelt එක නොදා වාහනේ පදවන්නේ නෑ නේද? Stop Loss කියන්නේ ඔබේ Seatbelt එක. Take Profit කියන්නේ ඔයාට බහින්න ඕන ගමනාන්තය.',
    diagram: 'sl_tp_visual',
    sections: [
      {
        heading: 'SL නැතුව ට්‍රේඩ් කළොත් මොකද වෙන්නේ?',
        body: [
          'එක හදිසි පුවතකින් (News) හෝ වේගවත් චලනයකින් ඔබේ මුළු ගිණුමම විනාඩි කිහිපයකින් බිංදුවට බහින්න පුළුවන්. ඒ නිසා කවදාවත් SL නැතුව ට්‍රේඩ් එකක් දාන්න එපා!',
        ],
      },
      {
        heading: 'SL සහ TP තබන නිවැරදි තැන්',
        body: ['අහඹු ලෙස "10 pips" කියලා දාන්න එපා. Chart එකේ ව්‍යුහය (Structure) අනුව දාන්න:'],
        points: [
          'Buy ට්‍රේඩ් එකක SL එක දාන්න ඕන ළඟම Support එකට ටිකක් පහළින්.',
          'Sell ට්‍රේඩ් එකක SL එක දාන්න ඕන ළඟම Resistance එකට ටිකක් ඉහළින්.',
          'TP එක දාන්න ඕන ඊළඟ ප්‍රබල Resistance/Support එකට ටිකක් කලින්.',
          'කවදාවත් පාඩුව වැඩි වෙනකොට SL එක පහළට/ඈතට අදින්න එපා!',
        ],
      },
    ],
    goldenRule: 'Trade එකක් දාන්න කලින්ම SL සහ TP දෙක තීරණය කරන්න. පාඩුවක් වැඩි වෙනකොට SL එක ඈතට අදින්න එපා.',
    checklist: [
      'හැම Demo ට්‍රේඩ් එකකම SL සහ TP දැමීමට පුරුදු වෙනවා.',
      'SL එක කියන්නේ පරාජයක් නොව, ලොකු අනතුරක් වළක්වා ගන්නා වියදමක් බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Stop Loss (SL)', meaning: 'අවදානම සීමා කරන ස්වයංක්‍රීය වැසීමේ මිල' },
      { term: 'Take Profit (TP)', meaning: 'ලාභය සුරකින ස්වයංක්‍රීය වැසීමේ මිල' },
      { term: 'Breakeven', meaning: 'ලාභය ආරම්භ වුණාම SL එක Entry මිලටම ගෙනැවිත් 0% risk කිරීම' },
    ],
    quiz: {
      question: 'ඔයා දාපු Buy ට්‍රේඩ් එක පාඩු පැත්තට ගිහින් Stop Loss එකට ළං වෙනවා. හරි ක්‍රියාව මොකක්ද?',
      options: [
        'SL එක තව පහළට ඇදලා තව ටිකක් බලන් ඉන්නවා',
        'සැලැස්මට ගරු කරලා SL එක වදින එකට ඉඩ දෙනවා',
        'SL එක මකලා දානවා',
      ],
      correctIndex: 1,
      explanation: 'විශිෂ්ටයි! SL එක වදින එකට ඉඩ දීමෙන් ඔබේ ගිණුම විශාල පාඩුවකින් ආරක්ෂා වෙනවා.',
    },
  },

  // ================= MODULE 3: CHARTS & CANDLESTICKS =================
  {
    id: 'l09',
    moduleId: 'm3',
    order: 9,
    title: 'Chart වර්ග සහ Timeframes (M1 සිට D1 දක්වා)',
    subtitle: 'ප්‍රස්ථාරය කියවන්නේ කොහොමද සහ මොන කාල රාමුවද බලන්න ඕන?',
    durationMinutes: 5,
    difficulty: 'මූලික',
    analogyTitle: 'දූරේක්ෂයකින් බලනවා වගේ',
    analogyBody:
      'M1 (විනාඩි 1) කියන්නේ ගසක එක කොළයක් ළඟින් බලනවා වගේ — මුළු වනාන්තරය පේන්නේ නෑ. D1 (දවසේ Chart එක) කියන්නේ උඩින් මුළු වනාන්තරයම දකිනවා වගේ.',
    diagram: 'chart_types',
    sections: [
      {
        heading: 'Chart වර්ග 3',
        body: ['බොහෝ වෘත්තීය ට්‍රේඩර්ස්ලා භාවිතා කරන්නේ Candlestick Chart එකයි.'],
        points: [
          'Line Chart: Close මිලවල් විතරක් යා කරනවා. Support/Resistance පැහැදිලිව බලන්න ලේසියි.',
          'Bar Chart: High, Low, Open, Close කෙටි ඉරි වලින් පෙන්වනවා.',
          'Candlestick Chart: වඩාත්ම පැහැදිලියි! Buyers සහ Sellers අතර යුද්ධය එක බැල්මෙන්ම පේනවා.',
        ],
      },
      {
        heading: 'Top-Down Analysis (Timeframes)',
        body: [
          'ආරම්භකයන්ට M1 / M5 වගේ වේගවත් charts අමාරුයි (Noise වැඩියි). ඒ වෙනුවට Higher Timeframe එකෙන් (D1 / H4) ප්‍රධාන දිශාව බලලා, H1 / M15 වලින් Entry එක හොයන්න.',
        ],
      },
    ],
    goldenRule: 'කුඩා Timeframe එකක (M1) ගැටෙන දේවල් විශ්වාස කරන්න කලින් H4 හෝ D1 එකේ ප්‍රධාන දිශාව බලන්න.',
    checklist: [
      'H1 කියන්නේ එක candle එකකට පැයක් බව දන්නවා.',
      'ආරම්භකයෙක් විදිහට M15, H1, H4, D1 වලින් පුහුණු වෙනවා.',
    ],
    keyTerms: [
      { term: 'Timeframe', meaning: 'එක් Candlestick එකක් නිර්මාණය වීමට ගතවන කාලය' },
      { term: 'Market Noise', meaning: 'කුඩා Timeframes වල පෙනෙන අහඹු සහ නොමඟ යවන මිල චලන' },
      { term: 'Top-Down Analysis', meaning: 'ලොකු Timeframe එකේ සිට කුඩා එකට විශ්ලේෂණය කිරීම' },
    ],
    quiz: {
      question: 'H4 Chart එකක තියෙන එක Candlestick එකකින් නියෝජනය වන්නේ කොච්චර කාලයක්ද?',
      options: ['විනාඩි 4ක්', 'පැය 4ක්', 'දවස් 4ක්'],
      correctIndex: 1,
      explanation: 'H4 යනු Hour 4 — එක් Candlestick එකකින් පැය 4ක මිල චලනය පෙන්වයි.',
    },
  },
  {
    id: 'l10',
    moduleId: 'm3',
    order: 10,
    title: 'එක Candlestick එකකින් කියන කතාව',
    subtitle: 'Open, High, Low, Close, Body සහ Wick — සජීවීව හදලා බලමු!',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'කඹ ඇදීමේ තරඟයක්',
    analogyBody:
      'හැම Candlestick එකක්ම Buyers (කොළ) සහ Sellers (රතු) අතර කඹ ඇදීමක්! දිග කොළ Body එකක් නම් Buyers දිනුවා. දිග යටි නූලක් (Lower Wick) නම් Sellers පහළට ඇද්දත් Buyers ඒක උඩට තල්ලු කළා.',
    diagram: 'candlestick_builder',
    sections: [
      {
        heading: 'Candlestick එකක කොටස් 4',
        body: ['පහළ තියෙන Interactive Builder එකේ sliders ඇදලා ඔබම Candle එකක් හදලා බලන්න!'],
        points: [
          'Open: ඒ කාලය පටන් ගත්ත මිල.',
          'Close: ඒ කාලය අවසන් වුණු මිල.',
          'High: ඒ කාලය තුළ මිල ගිය ඉහළම අගය (උඩ නූලේ අග).',
          'Low: ඒ කාලය තුළ මිල ගිය පහළම අගය (යට නූලේ අග).',
        ],
      },
      {
        heading: 'කොළ (Bullish) vs රතු (Bearish)',
        body: [
          'Close > Open නම් ඒක Bullish (කොළ) candle එකක් — මිල ඉහළ ගියා.',
          'Close < Open නම් ඒක Bearish (රතු) candle එකක් — මිල පහළ ගියා.',
        ],
      },
    ],
    goldenRule: 'Wick එක දිගයි කියන්නේ ඒ මිල මට්ටම මාකට් එක ප්‍රතික්ෂේප (Rejection) කළා කියන එකයි!',
    checklist: [
      'Bullish සහ Bearish candle එකක Open/Close පිහිටන තැන දන්නවා.',
      'Interactive builder එකෙන් Hammer සහ Doji එකක් හදලා බැලුවා.',
    ],
    keyTerms: [
      { term: 'Body', meaning: 'Open සහ Close අතර පිරුණු කොටස' },
      { term: 'Wick (Shadow)', meaning: 'High සහ Low දක්වා විහිදෙන සිහින් නූල' },
      { term: 'Rejection', meaning: 'මිල යම් මට්ටමකට ගොස් වේගයෙන් ආපසු හැරීම' },
    ],
    quiz: {
      question: 'එක Candlestick එකක Close මිල Open මිලට වඩා ඉහළයි නම් ඒක මොන වගේ Candle එකක්ද?',
      options: ['Bearish (රතු)', 'Bullish (කොළ)', 'Doji'],
      correctIndex: 1,
      explanation: 'Close මිල Open මිලට වඩා වැඩි නම් මිල ඉහළ ගිය නිසා එය Bullish (කොළ) Candle එකකි.',
    },
  },
  {
    id: 'l11',
    moduleId: 'm3',
    order: 11,
    title: 'වැදගත් Single Candlestick රටා',
    subtitle: 'Hammer, Shooting Star, Doji සහ Marubozu හඳුනාගන්න',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'රථවාහන සංඥා වගේ',
    analogyBody:
      'හැම තැනකම Hammer එකක් තිබුණාම Buy කරන්නේ නෑ! හරියට කහ එළිය පත්තු වුණු තැන බලනවා වගේ, මේ patterns වැදගත් වෙන්නේ Support හෝ Resistance එකක් ළඟ හැදුණොත් විතරයි.',
    diagram: 'single_patterns',
    sections: [
      {
        heading: 'මතක තබාගත යුතු Single Candles 4',
        body: ['මේ 4 chart එකේ නිතරම දකින්න ලැබෙනවා:'],
        points: [
          'Hammer: පුංචි Body එකක් උඩින්, දිග යටි නූලක් (Support ළඟ හැදුණොත් Buy ලකුණක්).',
          'Shooting Star: පුංචි Body එකක් යටින්, දිග උඩ නූලක් (Resistance ළඟ හැදුණොත් Sell ලකුණක්).',
          'Doji: Open සහ Close එකම වගේ — Buyers සහ Sellers දෙගොල්ලම සමානයි (තීරණයක් නෑ).',
          'Marubozu: දිග Body එකක්, නූල් නැති තරම් — ඉතා ප්‍රබල ගම්‍යතාවයක් (Momentum).',
        ],
      },
    ],
    goldenRule: 'Candlestick pattern එක තනියම පාවිච්චි කරන්න එපා — හැමවෙලේම "මේක හැදුණේ කොහෙද?" (Location) කියලා බලන්න.',
    checklist: [
      'Hammer සහ Shooting Star වෙනස දැන් එක බැල්මෙන්ම කියන්න පුළුවන්.',
      'Doji එකක් කියන්නේ මාකට් එකේ අවිනිශ්චිතතාවය (Indecision) බව දන්නවා.',
    ],
    keyTerms: [
      { term: 'Hammer', meaning: 'පහළට ගිය මිල නැවත ඉහළට තල්ලු කළ Bullish ලකුණ' },
      { term: 'Shooting Star', meaning: 'ඉහළට ගිය මිල නැවත පහළට තල්ලු කළ Bearish ලකුණ' },
      { term: 'Doji', meaning: 'Open ≈ Close, වෙළඳපොළේ තීරණයක් නැති මොහොත' },
    ],
    quiz: {
      question: 'දිගු පහළ යෑමකට පස්සේ ප්‍රබල Support මට්ටමක් මත දිග යටි නූලක් සහිත Hammer එකක් හැදුණා. මෙයින් කියවෙන්නේ මොකක්ද?',
      options: [
        'Buyers ලා නැවත ශක්තිමත් වී මිල ඉහළ යාමේ ඉඩකඩක් ඇත',
        'මාකට් එක සදහටම වහනවා',
        'අනිවාර්යයෙන් 100%ක් මිල වැටෙනවා',
      ],
      correctIndex: 0,
      explanation: 'Support මට්ටමකදී දිග යටි නූලක් (Lower Wick) කියන්නේ Sellers ලාගේ තෙරපුම Buyers ලා ප්‍රතික්ෂේප කළ බවයි.',
    },
  },
  {
    id: 'l12',
    moduleId: 'm3',
    order: 12,
    title: 'ප්‍රබල Combo Candlestick රටා',
    subtitle: 'Bullish/Bearish Engulfing, Morning Star සහ Evening Star',
    durationMinutes: 6,
    difficulty: 'මධ්‍යම',
    analogyTitle: 'දෙවනි පහරින් පළවෙනි කෙනාව සම්පූර්ණයෙන් යට කරනවා',
    analogyBody:
      'රතු පාට පුංචි Candle එකක් ළඟින් විශාල කොළ පාට Candle එකක් ඇවිත් ඒක සම්පූර්ණයෙන් ගිල ගන්නවා නම් (Engulfing), මාකට් එකේ බලය Sellers ලාගෙන් Buyers ලා අතට මාරු වුණා කියන එක පැහැදිලියි!',
    diagram: 'combo_patterns',
    sections: [
      {
        heading: 'වැඩියෙන්ම වැඩ කරන රටා 3',
        body: ['Candle 2ක් හෝ 3ක් එකට එකතු වෙලා දෙන Confirmation ඉතා ප්‍රබලයි:'],
        points: [
          'Bullish Engulfing: පුංචි රතු candle එකක් පසු විශාල කොළ candle එකක් එය සම්පූර්ණයෙන් ආවරණය කිරීම (Buy reversal).',
          'Bearish Engulfing: පුංචි කොළ candle එකක් පසු විශාල රතු candle එකක් එය සම්පූර්ණයෙන් ආවරණය කිරීම (Sell reversal).',
          'Morning Star / Evening Star: Candle 3ක හැරවුම් රටාව — ලොකු candle, මැද පුංචි Doji/Spinning top, නැවත විරුද්ධ දිශාවට ලොකු candle.',
        ],
      },
    ],
    goldenRule: 'Candle එක Close වෙනකම් ඉවසීමෙන් ඉන්න! අතරමැදදී පේන pattern එක අන්තිම තත්පරයේදී වෙනස් වෙන්න පුළුවන්.',
    checklist: [
      'Bullish සහ Bearish Engulfing හඳුනාගන්න පුළුවන්.',
      'Candle එක close වුණාට පස්සේ විතරක් තීරණය ගන්න පුරුදු වෙනවා.',
    ],
    keyTerms: [
      { term: 'Engulfing', meaning: 'විරුද්ධ දිශාවේ Candle එක සම්පූර්ණයෙන් ආවරණය කරන විශාල Candle එක' },
      { term: 'Morning Star', meaning: 'පහළ යන මාකට් එක ඉහළට හැරවෙන Candle 3 රටාව' },
      { term: 'Evening Star', meaning: 'ඉහළ යන මාකට් එක පහළට හැරවෙන Candle 3 රටාව' },
    ],
    quiz: {
      question: 'Candlestick pattern එකක් තහවුරු කරගන්න කළ යුතු හොඳම දේ මොකක්ද?',
      options: [
        'Candle එක හැදෙමින් තියෙද්දීම ඉක්මනින් trade එක දානවා',
        'Candle එක සම්පූර්ණයෙන් Close වෙනකම් ඉවසනවා',
        'අනිත් අය කියන එක අහනවා',
      ],
      correctIndex: 1,
      explanation: 'Candle එක Close වෙනකම් pattern එක තහවුරු වෙන්නේ නෑ. ඉවසීමෙන් ඉන්න එක ලොකු රහසක්.',
    },
  },

  // ================= MODULE 4: TECHNICAL ANALYSIS =================
  {
    id: 'l13',
    moduleId: 'm4',
    order: 13,
    title: 'Market Trend හඳුනා ගන්නා හැටි (HH, HL, LH, LL)',
    subtitle: 'Uptrend, Downtrend සහ Sideways Range වෙන් කරලා අඳුනගන්න',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'පඩිපෙළක් නගිනවා සහ බහිනවා වගේ',
    analogyBody:
      'ඔයා පඩිපෙළක් නගිනකොට හැම පඩියක්ම කලින් පඩියට වඩා උඩින් තියෙනවා (Uptrend). පඩිපෙළක් බහිනකොට පහළින් තියෙනවා (Downtrend). තැනිතලාවක ඇවිදිනවා නම් මිල එකම සීමාවක යනවා (Sideways/Range).',
    diagram: 'market_structure',
    sections: [
      {
        heading: 'මාකට් ව්‍යුහය (Market Structure)',
        body: ['Chart එක දිහා බලලා මේ මූලික කාරණා 3 සොයාගන්න:'],
        points: [
          'Uptrend: Higher Highs (HH) සහ Higher Lows (HL) හැදෙනවා → ප්‍රධානව Buy අවස්ථා හොයන්න.',
          'Downtrend: Lower Highs (LH) සහ Lower Lows (LL) හැදෙනවා → ප්‍රධානව Sell අවස්ථා හොයන්න.',
          'Sideways (Range): මිල එකම ඉහළ/පහළ සීමාවක් අතර දෝලනය වෙනවා → ඉවසන්න හෝ Range edges වල ට්‍රේඩ් කරන්න.',
        ],
      },
    ],
    goldenRule: '"The Trend Is Your Friend" — වේගයෙන් උඩට යන මාකට් එකකට විරුද්ධව Sell කරන්න යන්න එපා!',
    checklist: [
      'Chart එකක් දැක්ක ගමන් HH/HL ද LH/LL ද කියලා බලන්න පුළුවන්.',
      'Trend එකේ දිශාවට ට්‍රේඩ් කිරීමේ වාසිය තේරුම් ගත්තා.',
    ],
    keyTerms: [
      { term: 'HH / HL', meaning: 'Higher High / Higher Low — Uptrend ලකුණු' },
      { term: 'LH / LL', meaning: 'Lower High / Lower Low — Downtrend ලකුණු' },
      { term: 'Sideways / Range', meaning: 'පැහැදිලි Trend එකක් නැතිව සමාන්තරව යාම' },
    ],
    quiz: {
      question: 'මිල දිගටම Lower Highs (LH) සහ Lower Lows (LL) හදනවා නම් ඒ මොන වගේ Trend එකක්ද?',
      options: ['Uptrend', 'Downtrend', 'Sideways Range'],
      correctIndex: 1,
      explanation: 'Lower Highs සහ Lower Lows හැදෙනවා කියන්නේ මාකට් එක පහළට ගමන් කරන Downtrend එකක්.',
    },
  },
  {
    id: 'l14',
    moduleId: 'm4',
    order: 14,
    title: 'Support සහ Resistance ඇඳීම (Zones!)',
    subtitle: 'ඉරක් නෙවෙයි, කලාපයක් (Zone) විදිහට නිවැරදිව හඳුනාගමු',
    durationMinutes: 6,
    difficulty: 'වැදගත්',
    analogyTitle: 'බෝලයක් බිමට සහ සිවිලිමට ගහනවා වගේ',
    analogyBody:
      'කාමරයක් ඇතුළේ බෝලයක් බිමට ගැහුවම උඩට පනිනවා (Support). සිවිලිමේ වැදුණම ආපහු පහළට වැටෙනවා (Resistance). හැබැයි කවදාහරි වේගයෙන් ගහලා සිවිලිම කඩලා උඩ තට්ටුවට ගියොත්, ඒ පරණ සිවිලිම දැන් අලුත් බිම (Support) බවට පත් වෙනවා!',
    diagram: 'support_resistance',
    sections: [
      {
        heading: 'නිවැරදිව S/R අඳින රීති',
        body: ['ආරම්භකයන් කරන ලොකුම වැරැද්ද තමයි හැම තැනම ඉරි 20ක් විතර අඳින එක. පැහැදිලිම තැන් 2-3ක් විතරක් අඳින්න.'],
        points: [
          'අවම වශයෙන් දෙපාරක් හෝ තුන්පාරක් මිල හැරුණු ප්‍රධාන තැන් බලන්න.',
          'තනි ඉරකට වඩා කුඩා Zone එකක් (පෙට්ටියක්) විදිහට අඳින්න.',
          'කඩාගෙන ගිය Resistance එකක් පසුව Support එකක් බවට හැරෙන්න පුළුවන් (Role Reversal).',
        ],
      },
    ],
    goldenRule: 'Chart එක පිරෙන්න ඉරි අඳින්න එපා. ලොකුම Timeframe එකේ (H4/D1) පැහැදිලිවම පේන මට්ටම් 2-3ක් හොඳටම ඇති.',
    checklist: [
      'Support (බිම) සහ Resistance (සිවිලිම) තේරුම් ගත්තා.',
      'Role Reversal (Resistance → Support) සංකල්පය දන්නවා.',
    ],
    keyTerms: [
      { term: 'Support', meaning: 'මිල පහළ බැස නැවත ඉහළට හැරෙන්න ඉඩ ඇති කලාපය' },
      { term: 'Resistance', meaning: 'මිල ඉහළ ගොස් නැවත පහළට හැරෙන්න ඉඩ ඇති කලාපය' },
      { term: 'Role Reversal', meaning: 'කඩාගෙන ගිය Resistance එකක් නව Support එකක් වීම' },
    ],
    quiz: {
      question: 'ප්‍රබල Resistance කලාපයක් මිල විසින් ඉහළට කඩාගෙන ගියොත්, පසුව මිල නැවත ඒ මට්ටමට ආවම බොහෝ විට එය ක්‍රියා කරන්නේ කොහොමද?',
      options: ['අලුත් Support එකක් විදිහට', 'කිසිම වැදගත්කමක් නෑ', 'හැමවෙලේම බිංදුවට වැටෙනවා'],
      correctIndex: 0,
      explanation: 'Role Reversal! කැඩුණු Resistance එක බොහෝ විට නව Support එකක් බවට පත් වෙනවා.',
    },
  },
];
