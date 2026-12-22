import { Course } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_coding_studio_1797979519971.jpg';

export const COURSES: Course[] = [
  {
    id: 'python',
    title: 'Python මුල සිට',
    shortName: 'Python',
    category: 'beginner',
    levelLabel: 'ආරම්භක',
    runner: 'python',
    image: '/src/assets/images/course_python_visual_1797979519307.jpg',
    imageAlt: 'Python ක්‍රමලේඛන භාෂාව නිරූපණය කරන ජ්‍යාමිතික රූපය',
    description: 'ඉගෙන ගැනීමට පහසුම හා බලවත්ම programming භාෂාව. Print, Variables, Conditions, Loops, Lists සහ Functions සරල සිංහලෙන්.',
    usedFor: 'AI, Data Science, Automation, Web Backend',
    lessons: [
      {
        id: 'py-1',
        number: 1,
        title: 'හැඳින්වීම සහ print() භාවිතය',
        durationMin: 6,
        xpReward: 20,
        summary: 'Python කියන්නේ මොකක්ද සහ තිරයේ ප්‍රතිඵලයක් පෙන්වන්නේ කොහොමද කියලා ඉගෙන ගන්න.',
        paragraphs: [
          'Python කියන්නේ කියවන්නත් ලියන්නත් ඉතාම සරල programming භාෂාවක්. ඒක ඉංග්‍රීසි වාක්‍ය ලියනවා වගේ පැහැදිලි නිසා අලුතින් coding ඉගෙන ගන්න අයට හොඳම ආරම්භය Python.',
          'පරිගණකයට තිරයේ යමක් පෙන්වන්න කියන්න අපි print() කියන function එක පාවිච්චි කරනවා.',
        ],
        bullets: [
          'අකුරු / වචන (Text) ලියද්දි " " හෝ \' \' ඇතුළේ දාන්න ඕනේ.',
          'ඉලක්කම් සහ ගණන් ලියද්දි quotation ලකුණු දාන්න අවශ්‍ය නෑ.',
          '# ලකුණෙන් පස්සේ ලියන දේවල් comments — ඒවා run වෙන්නේ නෑ.',
        ],
        syntaxNotes: [
          { code: 'print("ආයුබෝවන්")', meaning: 'තිරයේ text එකක් පෙන්වයි' },
          { code: 'print(10 + 25)', meaning: 'ගණනය කරලා පිළිතුර (35) පෙන්වයි' },
        ],
        tip: 'Editor එකේ තියෙන වචන වෙනස් කරලා ඔයාගෙ නම print වෙන විදිහට Run කරලා බලන්න.',
        challenge: 'ඔයාගේ නම සහ ඔයා ඉන්න නගරය වෙන වෙනම පේළි දෙකකින් print කරන්න.',
        starterCode: `# මගේ පළවෙනි Python program එක
print("ආයුබෝවන් Python!")
print("මම සිංහලෙන් coding ඉගෙන ගන්නවා.")
print(10 + 25)`,
        solutionCode: `print("මගේ නම කසුන්")
print("මම ඉන්නේ කොළඹ")
print(2026 - 2005)`,
        quiz: {
          question: 'Python වලින් තිරයේ යමක් පෙන්වන්න පාවිච්චි කරන නිවැරදි function එක මොකක්ද?',
          options: ['echo("Hello")', 'print("Hello")', 'show("Hello")', 'display "Hello"'],
          answerIndex: 1,
          explanation: 'Python වල තිරයේ output එකක් පෙන්වන්න හැමවිටම print() පාවිච්චි කරනවා.',
        },
      },
      {
        id: 'py-2',
        number: 2,
        title: 'විචල්‍යයන් (Variables)',
        durationMin: 8,
        xpReward: 25,
        summary: 'දත්ත මතකයේ ගබඩා කරලා නැවත පාවිච්චි කරන්න variables හදන හැටි.',
        paragraphs: [
          'Variable එකක් කියන්නේ නමක් තියෙන පෙට්ටියක් වගේ දෙයක්. ඒ ඇතුළේ අපිට නමක්, වයසක්, මිලක් වගේ ඕනෑම දත්තයක් ගබඩා කරලා තියාගන්න පුළුවන්.',
          'Python වල variable එකක් හදන්න = ලකුණ පාවිච්චි කරනවා. Variable එකේ වර්ගය (type) වෙනම කියන්න ඕනේ නෑ.',
        ],
        bullets: [
          'Variable නමක හිස් තැන් (space) තියන්න බෑ — ඒ වෙනුවට _ (underscore) පාවිච්චි කරන්න.',
          'Variable නමක් ඉලක්කමකින් පටන් ගන්න බෑ (2name වැරදියි, name2 හරි).',
          'Python වල අකුරු වල ලොකු/පොඩි බව (case) වැදගත්: name සහ Name කියන්නේ දෙකක්.',
        ],
        syntaxNotes: [
          { code: 'name = "කසුන්"', meaning: 'name කියන variable එකට text එකක් දානවා' },
          { code: 'age = 20', meaning: 'age කියන variable එකට අංකයක් දානවා' },
        ],
        challenge: 'price සහ qty කියලා variable දෙකක් හදලා, total = price * qty ගණනය කරලා print කරන්න.',
        starterCode: `name = "කසුන්"
age = 20
next_year = age + 1

print("නම:", name)
print("දැන් වයස:", age)
print("ලබන අවුරුද්දේ වයස:", next_year)`,
        solutionCode: `price = 450
qty = 3
total = price * qty

print("මුළු මුදල රු.:", total)`,
        quiz: {
          question: 'පහත variable නම් වලින් Python වලට නිවැරදි එක මොකක්ද?',
          options: ['first name', '1st_user', 'student_marks', 'total-price'],
          answerIndex: 2,
          explanation: 'Variable නමකට අකුරු, ඉලක්කම් (මුලට නැතිව) සහ underscore (_) පමණක් පාවිච්චි කළ හැක.',
        },
      },
      {
        id: 'py-3',
        number: 3,
        title: 'දත්ත වර්ග (Data Types)',
        durationMin: 8,
        xpReward: 25,
        summary: 'str, int, float සහ bool යන ප්‍රධාන දත්ත වර්ග 4 හඳුනාගන්න.',
        paragraphs: [
          'Python වල දත්ත වර්ගය අනුව ඒ දත්තයෙන් කරන්න පුළුවන් වැඩ වෙනස් වෙනවා. අපි වැඩිපුරම පාවිච්චි කරන මූලික වර්ග 4ක් තියෙනවා.',
          'ඕනෑම variable එකක දත්ත වර්ගය බලාගන්න type() function එක පාවිච්චි කරන්න පුළුවන්.',
        ],
        bullets: [
          'str (String): අකුරු හෝ වාක්‍ය. උදා: "කොළඹ"',
          'int (Integer): දශම නැති පූර්ණ සංඛ්‍යා. උදා: 100, -5',
          'float: දශම සංඛ්‍යා. උදා: 30.5, 3.14',
          'bool (Boolean): සත්‍ය (True) හෝ අසත්‍ය (False).',
        ],
        syntaxNotes: [
          { code: 'type(30.5)', meaning: "<class 'float'> ආපසු ලබා දෙයි" },
          { code: 'int("45")', meaning: 'text එකක් පූර්ණ සංඛ්‍යාවකට හරවයි' },
        ],
        challenge: 'ඔයා කැමති පොතක නම, පිටු ගණන, මිල (දශම සංඛ්‍යාවකින්) සහ කියවලා ඉවරද කියන boolean එක print කරන්න.',
        starterCode: `city = "කොළඹ"
population = 600000
temp = 30.5
is_sunny = True

print(city, "->", type(city))
print(population, "->", type(population))
print(temp, "->", type(temp))
print(is_sunny, "->", type(is_sunny))`,
        solutionCode: `book = "ගම්පෙරළිය"
pages = 280
price = 950.50
finished = False

print(book, type(book))
print(pages, type(pages))
print(price, type(price))
print(finished, type(finished))`,
        quiz: {
          question: '3.14 කියන අගය අයිති වෙන්නේ මොන data type එකටද?',
          options: ['str', 'int', 'float', 'bool'],
          answerIndex: 2,
          explanation: 'දශම තිතක් තියෙන සංඛ්‍යා හැමවිටම Python වල float (floating-point number) වේ.',
        },
      },
      {
        id: 'py-4',
        number: 4,
        title: 'Strings සහ f-strings',
        durationMin: 9,
        xpReward: 25,
        summary: 'වචන එකතු කිරීම, f-strings වලින් පිළිවෙළට output හදන හැටි සහ len(), upper().',
        paragraphs: [
          'String එකක් ඇතුළට variables ලේසියෙන්ම දාන්න Python වල තියෙන හොඳම ක්‍රමය f-string එක. quotation ලකුණට කලින් f අකුරක් දාලා, {variable} විදිහට ලියන්න.',
          'ඒ වගේම text එකක අකුරු ගණන බලන්න len() සහ ලොකු අකුරුවලට හරවන්න .upper() පාවිච්චි කරන්න පුළුවන්.',
        ],
        syntaxNotes: [
          { code: 'f"නම: {name}"', meaning: 'variable අගය කෙළින්ම text එක ඇතුළට දමයි' },
          { code: 'len("Hello")', meaning: 'අකුරු ගණන (5) ආපසු ලබා දෙයි' },
          { code: 'word.upper()', meaning: 'සියලු අකුරු කැපිටල් කරයි' },
        ],
        challenge: 'name සහ score කියන variable දෙක f-string එකක් ඇතුළේ දාලා සම්පූර්ණ වාක්‍යයක් print කරන්න.',
        starterCode: `name = "සඳුනි"
score = 92
subject = "python"

print(f"{name}ට {subject.upper()} සඳහා ලකුණු {score}ක් ලැබුණා!")
print("වචනයේ අකුරු ගණන:", len(subject))`,
        solutionCode: `student = "නිමල්"
marks = 88
print(f"{student} ලබාගත් ලකුණු ගණන {marks} / 100 කි.")`,
        quiz: {
          question: 'len("Code") මගින් ලැබෙන පිළිතුර මොකක්ද?',
          options: ['3', '4', '5', '"Code"'],
          answerIndex: 1,
          explanation: 'C, o, d, e කියලා අකුරු 4ක් තියෙන නිසා len("Code") අගය 4 වේ.',
        },
      },
      {
        id: 'py-5',
        number: 5,
        title: 'තීරණ ගැනීම (if / elif / else)',
        durationMin: 10,
        xpReward: 30,
        summary: 'කොන්දේසි අනුව වැඩසටහනේ ගමන් මග වෙනස් කරන හැටි.',
        paragraphs: [
          'සාමාන්‍ය ජීවිතයේ අපි තීරණ ගන්නවා වගේ, code එකක් ඇතුළෙත් කොන්දේසියක් අනුව වැඩක් කරන්න if, elif සහ else පාවිච්චි කරනවා.',
          'Python වල කොන්දේසිය අවසානයේ : (colon) දැමීමත්, ඊළඟ පේළිය space 4ක් ඇතුළට ගැනීමත් (indentation) අනිවාර්යයි.',
        ],
        bullets: [
          '== සමානද? | != අසමානද? | >= වැඩි හෝ සමානද?',
          'කොන්දේසි දෙකම සත්‍ය විය යුතු නම් and පාවිච්චි කරන්න.',
          'ඕනෑම එකක් සත්‍ය නම් ඇති විට or පාවිච්චි කරන්න.',
        ],
        syntaxNotes: [
          { code: 'if marks >= 75:', meaning: 'පළමු කොන්දේසිය පරීක්ෂා කරයි' },
          { code: 'elif marks >= 50:', meaning: 'පළමු එක වැරදි නම් දෙවැන්න බලයි' },
          { code: 'else:', meaning: 'උඩ සියල්ල වැරදි නම් මෙය run වේ' },
        ],
        tip: 'marks = 82 වෙනුවට 60 හෝ 35 දාලා Run කරලා වෙනස බලන්න.',
        challenge: 'temperature අගය 30ට වැඩි නම් "උණුසුම් දවසක්", නැත්නම් "සිසිල් දවසක්" කියලා print කරන්න.',
        starterCode: `marks = 82

if marks >= 75:
    print("විශිෂ්ටයි! ඔබට A සාමාර්ථයක්.")
elif marks >= 50:
    print("සුභ පැතුම්! ඔබ සමත්.")
else:
    print("කණගාටුයි, තව ටිකක් උත්සාහ කරන්න.")`,
        solutionCode: `temperature = 28

if temperature > 30:
    print("අද උණුසුම් දවසක්.")
else:
    print("අද සිසිල් දවසක්.")`,
        quiz: {
          question: 'Python වල if කොන්දේසියකට පස්සේ අගට දාන්න ඕනේ ලකුණ මොකක්ද?',
          options: [';', ':', '{', '.'],
          answerIndex: 1,
          explanation: 'Python වල if, elif, else, for, while සහ def පේළි හැම එකක්ම : (colon) එකෙන් අවසන් විය යුතුය.',
        },
      },
      {
        id: 'py-6',
        number: 6,
        title: 'පුනරාවර්තන (for & while Loops)',
        durationMin: 10,
        xpReward: 30,
        summary: 'එකම කාර්යය වේගයෙන් කිහිප වතාවක් කරගන්න loops භාවිතය.',
        paragraphs: [
          '1 ඉඳන් 100 දක්වා print කරන්න වුණොත් print() පේළි 100ක් ලියන්න අවශ්‍ය නෑ. ඒ වෙනුවට loop එකක් පාවිච්චි කරලා පේළි 2කින් වැඩේ කරගන්න පුළුවන්.',
          'වාර ගණන දන්නවා නම් for loop එකත්, කොන්දේසියක් සත්‍ය වන තෙක් දිවිය යුතු නම් while loop එකත් පාවිච්චි කරනවා.',
        ],
        syntaxNotes: [
          { code: 'range(1, 6)', meaning: '1, 2, 3, 4, 5 යන අංක සාදයි (6 නැත)' },
          { code: 'while count <= 3:', meaning: 'count 3ට වඩා අඩු හෝ සමාන තෙක් run වේ' },
        ],
        challenge: 'for loop එකක් පාවිච්චි කරලා 5 වරක් ගුණන වගුව (5 x 1 = 5 සිට 5 x 5 = 25 දක්වා) print කරන්න.',
        starterCode: `# for loop උදාහරණය
for i in range(1, 6):
    print(f"අංකය: {i}")

# while loop උදාහරණය
count = 1
while count <= 3:
    print("පුහුණු වටය:", count)
    count += 1`,
        solutionCode: `for i in range(1, 6):
    print(f"5 x {i} = {5 * i}")`,
        quiz: {
          question: 'range(1, 4) කිව්වාම ලැබෙන අංක මොනවාද?',
          options: ['1, 2, 3, 4', '1, 2, 3', '0, 1, 2, 3', '2, 3, 4'],
          answerIndex: 1,
          explanation: 'range(start, stop) හි stop අගය ඇතුළත් වෙන්නේ නැහැ. ඒ නිසා 1, 2, 3 ලැබේ.',
        },
      },
      {
        id: 'py-7',
        number: 7,
        title: 'Lists සහ Functions',
        durationMin: 12,
        xpReward: 40,
        summary: 'දත්ත ලැයිස්තු (lists) ගබඩා කිරීම සහ නැවත පාවිච්චි කළ හැකි functions ලිවීම.',
        paragraphs: [
          'List එකක් කියන්නේ එකම variable එක ඇතුළේ දත්ත ගොඩක් පිළිවෙළට තියාගන්න ක්‍රමයක්. List වල පළවෙනි item එකේ index අංකය 0 වේ.',
          'Function එකක් කියන්නේ නැවත නැවත පාවිච්චි කරන්න පුළුවන් code කොටසක්. def කියන keyword එකෙන් function එකක් හදනවා.',
        ],
        syntaxNotes: [
          { code: 'fruits[0]', meaning: 'List එකේ පළමු අගය ලබා ගනී' },
          { code: 'fruits.append("අඹ")', meaning: 'List එකේ අගට අලුත් අගයක් එකතු කරයි' },
          { code: 'def add(a, b):', meaning: 'නව function එකක් අර්ථ දක්වයි' },
        ],
        challenge: 'circle_area හෝ rectangle_area කියලා function එකක් හදලා, දිග සහ පළල දුන්නාම වර්ගඵලය return කරන්න.',
        starterCode: `fruits = ["අඹ", "කෙසෙල්", "පැපොල්"]
fruits.append("දොඩම්")

for f in fruits:
    print("පලතුර:", f)

def greet(name):
    return f"ආයුබෝවන් {name}! ඔබට සුභ දවසක්."

print(greet("තාරක"))
print(greet("හිරුණි"))`,
        solutionCode: `def rectangle_area(length, width):
    return length * width

print("වර්ගඵලය:", rectangle_area(8, 5))`,
        quiz: {
          question: 'items = ["a", "b", "c"] නම් items[1] අගය මොකක්ද?',
          options: ['"a"', '"b"', '"c"', '1'],
          answerIndex: 1,
          explanation: 'Python list index ආරම්භ වන්නේ 0න්. 0->"a", 1->"b", 2->"c".',
        },
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript මුල සිට',
    shortName: 'JavaScript',
    category: 'web',
    levelLabel: 'ආරම්භක · Web',
    runner: 'javascript',
    image: '/src/assets/images/course_javascript_visual_1797979520752.jpg',
    imageAlt: 'JavaScript ක්‍රමලේඛන තර්කනය නිරූපණය කරන ජ්‍යාමිතික රූපය',
    description: 'වෙබ් අඩවි interactive කරන්න පාවිච්චි කරන ප්‍රධාන භාෂාව. Browser එක ඇතුළෙම සජීවීව code run කරලා ඉගෙන ගන්න.',
    usedFor: 'Interactive Websites, React, Node.js, Mobile Apps',
    lessons: [
      {
        id: 'js-1',
        number: 1,
        title: 'JavaScript හැඳින්වීම සහ console.log()',
        durationMin: 6,
        xpReward: 20,
        summary: 'Web browser එකේ කෙළින්ම run වෙන JavaScript සමඟ පළමු පියවර තබන්න.',
        paragraphs: [
          'අද අපි පාවිච්චි කරන හැම නවීන වෙබ් අඩවියක්ම ක්‍රියාත්මක වෙන්නේ JavaScript වලින්. Button click කළාම දේවල් වෙනස් වෙන්නේ, form පරීක්ෂා කරන්නේ JavaScript මගිනි.',
          'Output එකක් බලාගන්න අපි console.log() භාවිතා කරනවා.',
        ],
        syntaxNotes: [
          { code: 'console.log("Hi")', meaning: 'ප්‍රතිඵලය console එකේ පෙන්වයි' },
        ],
        challenge: 'console.log() පාවිච්චි කරලා 12 * 8 පිළිතුර පෙන්වන්න.',
        starterCode: `console.log("ආයුබෝවන් JavaScript!");
console.log("2 + 3 =", 2 + 3);
console.log("අද හොඳ දවසක්!");`,
        solutionCode: `console.log("12 x 8 =", 12 * 8);`,
        quiz: {
          question: 'JavaScript වල console එකට message එකක් print කරන්නේ කොහොමද?',
          options: ['print("Hi")', 'console.log("Hi")', 'echo("Hi")', 'write("Hi")'],
          answerIndex: 1,
          explanation: 'JavaScript හි output බලාගැනීමට console.log() භාවිතා කරයි.',
        },
      },
      {
        id: 'js-2',
        number: 2,
        title: 'let සහ const Variables',
        durationMin: 8,
        xpReward: 25,
        summary: 'වෙනස් කළ හැකි සහ වෙනස් කළ නොහැකි variables හදන හැටි.',
        paragraphs: [
          'නවීන JavaScript වල variable හදන්න const සහ let කියන keyword දෙක පාවිච්චි කරනවා.',
          'අගය පස්සේ වෙනස් නොවෙනවා නම් හැමවිටම const පාවිච්චි කරන්න. පස්සේ අගය වෙනස් කරන්න ඕනේ නම් let පාවිච්චි කරන්න.',
        ],
        syntaxNotes: [
          { code: 'const country = "Sri Lanka";', meaning: 'වෙනස් කළ නොහැකි variable එකක්' },
          { code: 'let score = 0;', meaning: 'පසුව වෙනස් කළ හැකි variable එකක්' },
        ],
        challenge: 'score variable එක 10කින් පටන් ගෙන, තව 15ක් එකතු කරලා print කරන්න.',
        starterCode: `const country = "ශ්‍රී ලංකාව";
let score = 10;
score = score + 5;

console.log("රට:", country);
console.log("ලකුණු:", score);`,
        solutionCode: `let score = 10;
score += 15;
console.log("අලුත් ලකුණු:", score);`,
        quiz: {
          question: 'පස්සේ වෙනස් කරන්න බැරි variable එකක් හදන්නේ කොහොමද?',
          options: ['let x = 5', 'const x = 5', 'fixed x = 5', 'change x = 5'],
          answerIndex: 1,
          explanation: 'const මගින් හදන variables වලට නැවත වෙනත් අගයක් assign කළ නොහැක.',
        },
      },
      {
        id: 'js-3',
        number: 3,
        title: 'Conditions (if / else)',
        durationMin: 8,
        xpReward: 25,
        summary: 'තර්කානුකූල තීරණ ගැනීම සහ strict equality (===).',
        paragraphs: [
          'JavaScript වල if කොන්දේසිය වරහන් () ඇතුළේ ලියනවා. ඒ යටතේ run වෙන code එක { } වරහන් ඇතුළේ ලියනවා.',
          'අගය සහ data type එක දෙකම සමානද කියලා බලන්න === පාවිච්චි කරන්න.',
        ],
        challenge: 'age 18 හෝ වැඩි නම් "ඡන්දය දාන්න පුළුවන්", නැත්නම් "තවම බෑ" කියලා print කරන්න.',
        starterCode: `const age = 20;

if (age >= 18) {
  console.log("ඔබට ඡන්දය ප්‍රකාශ කළ හැක.");
} else {
  console.log("තවම වයස සම්පූර්ණ නැත.");
}`,
        solutionCode: `const age = 16;
if (age >= 18) {
  console.log("ඡන්දය දාන්න පුළුවන්");
} else {
  console.log("තවම බෑ");
}`,
        quiz: {
          question: 'JavaScript වල අගය සහ type එක දෙකම සමානදැයි බලන්න පාවිච්චි කරන්නේ?',
          options: ['=', '==', '===', ':='],
          answerIndex: 2,
          explanation: '=== (strict equality) මගින් අගය සහ data type දෙකම නිවැරදිව පරීක්ෂා කරයි.',
        },
      },
      {
        id: 'js-4',
        number: 4,
        title: 'Functions සහ Arrow Functions',
        durationMin: 10,
        xpReward: 30,
        summary: 'සාමාන්‍ය functions සහ නවීන arrow functions (=>) ලිවීම.',
        paragraphs: [
          'Function එකක් මගින් code නැවත නැවත ලියන්නේ නැතිව පාවිච්චි කරන්න පුළුවන්. නවීන JavaScript වල කෙටි arrow functions (=>) ගොඩක් ජනප්‍රියයි.',
        ],
        challenge: 'අංකයක් දුන්නාම ඒකේ දෙගුණය return කරන double කියලා function එකක් ලියන්න.',
        starterCode: `function greet(name) {
  return \`ආයුබෝවන් \${name}!\`;
}

const add = (a, b) => a + b;

console.log(greet("නිමල්"));
console.log("5 + 7 =", add(5, 7));`,
        solutionCode: `const double = (n) => n * 2;
console.log("දෙගුණය:", double(15));`,
        quiz: {
          question: 'Function එකකින් අගයක් ආපසු ලබා දෙන්න පාවිච්චි කරන keyword එක මොකක්ද?',
          options: ['send', 'output', 'return', 'give'],
          answerIndex: 2,
          explanation: 'return keyword එක මගින් function එකෙන් අගයක් ආපසු ලබා දෙයි.',
        },
      },
      {
        id: 'js-5',
        number: 5,
        title: 'Arrays සහ map()',
        durationMin: 10,
        xpReward: 35,
        summary: 'දත්ත ලැයිස්තු සමඟ වැඩ කිරීම සහ map / forEach ක්‍රම.',
        paragraphs: [
          'JavaScript වල ලැයිස්තුවකට Array කියනවා. Array එකක් ඇතුළේ තියෙන හැම item එකකටම වෙනසක් කරන්න .map() පාවිච්චි කරනවා.',
        ],
        challenge: 'marks array එකේ හැම ලකුණකටම +5 බැගින් එකතු කරලා අලුත් array එකක් print කරන්න.',
        starterCode: `const cities = ["Colombo", "Kandy", "Galle"];
cities.push("Matara");

console.log("නගර ගණන:", cities.length);
cities.forEach((city, idx) => {
  console.log(\`\${idx + 1}. \${city}\`);
});

const prices = [100, 250, 400];
const discounted = prices.map((p) => p * 0.9);
console.log("10% වට්ටම් සමඟ:", discounted);`,
        solutionCode: `const marks = [65, 72, 80, 91];
const boosted = marks.map((m) => m + 5);
console.log("අලුත් ලකුණු:", boosted);`,
        quiz: {
          question: 'Array එකක තියෙන අගයන් ගණන ලබා ගන්නේ කොහොමද?',
          options: ['arr.count', 'arr.size()', 'arr.length', 'len(arr)'],
          answerIndex: 2,
          explanation: 'JavaScript array වල මුළු elements ගණන .length property එකෙන් ලබාගත හැක.',
        },
      },
    ],
  },
  {
    id: 'htmlcss',
    title: 'HTML & CSS වෙබ් නිර්මාණය',
    shortName: 'HTML & CSS',
    category: 'web',
    levelLabel: 'ආරම්භක · Web',
    runner: 'html',
    image: '/src/assets/images/course_htmlcss_visual_1797979517797.jpg',
    imageAlt: 'HTML සහ CSS වෙබ් පිටු සැකිල්ල නිරූපණය කරන ජ්‍යාමිතික රූපය',
    description: 'වෙබ් පිටු හදන හැටි සහ ලස්සනට design කරන හැටි සජීවී preview එකක් සමඟම මුල සිට ඉගෙන ගන්න.',
    usedFor: 'Web Pages, Landing Pages, Portfolios, UI Design',
    lessons: [
      {
        id: 'html-1',
        number: 1,
        title: 'මුල්ම HTML වෙබ් පිටුව',
        durationMin: 6,
        xpReward: 20,
        summary: 'HTML tags වලින් වෙබ් පිටුවක මූලික සැකිල්ල නිර්මාණය කිරීම.',
        paragraphs: [
          'HTML කියන්නේ වෙබ් පිටුවක ඇටසැකිල්ල හදන භාෂාව. හැම අංගයක්ම <tag> සහ </tag> ඇතුළේ ලියනවා.',
        ],
        bullets: [
          '<h1> සිට <h6> දක්වා මාතෘකා (headings).',
          '<p> කියන්නේ ඡේදයක් (paragraph).',
          '<button> කියන්නේ ක්ලික් කළ හැකි බොත්තමක්.',
        ],
        challenge: 'මාතෘකාව වෙනස් කරලා ඔයාගේ නමින් පොඩි හැඳින්වීමක් හදන්න.',
        starterCode: `<style>
  body { font-family: sans-serif; padding: 24px; color: #0f172a; }
  h1 { color: #0284c7; margin-bottom: 8px; }
</style>

<h1>මගේ පළවෙනි වෙබ් පිටුව</h1>
<p>මම දැන් HTML සිංහලෙන් ප්‍රායෝගිකව ඉගෙන ගන්නවා!</p>
<button>තව දැනගන්න</button>`,
        solutionCode: `<h1>කසුන්ගේ Portfolio එක</h1>
<p>මම වෙබ් නිර්මාණය ඉගෙන ගන්න ශිෂ්‍යයෙක්.</p>
<button>සම්බන්ධ වන්න</button>`,
        quiz: {
          question: 'HTML වල විශාලම ප්‍රධාන මාතෘකාව දාන්නේ මොන tag එකෙන්ද?',
          options: ['<p>', '<h6>', '<h1>', '<head>'],
          answerIndex: 2,
          explanation: '<h1> කියන්නේ පිටුවක ප්‍රධානම සහ විශාලම මාතෘකාව.',
        },
      },
      {
        id: 'html-2',
        number: 2,
        title: 'ලැයිස්තු සහ Links',
        durationMin: 7,
        xpReward: 25,
        summary: 'ul, ol, li ලැයිස්තු සහ <a> hyper-links එකතු කරන හැටි.',
        paragraphs: [
          'වෙබ් පිටුවක කරුණු පිළිවෙළට දාන්න <ul> (bullet list) හෝ <ol> (අංකිත ලැයිස්තු) පාවිච්චි කරනවා.',
          'වෙනත් පිටුවකට යන්න <a> tag එකයි href attribute එකයි පාවිච්චි කරනවා.',
        ],
        challenge: 'ලැයිස්තුවට ඔයා ඉගෙන ගන්න කැමති තවත් භාෂාවක් එකතු කරන්න.',
        starterCode: `<style>
  body { font-family: sans-serif; padding: 22px; color: #1e293b; }
  ul { line-height: 1.9; }
  a { color: #0284c7; font-weight: 600; }
</style>

<h2>මගේ ඉගෙනුම් සැලැස්ම</h2>
<ul>
  <li>HTML සහ CSS</li>
  <li>JavaScript</li>
  <li>Python</li>
</ul>
<p>වැඩිදුර තොරතුරු සඳහා <a href="#top">මෙතන බලන්න</a>.</p>`,
        solutionCode: `<h2>මගේ ප්‍රියතම භාෂා</h2>
<ol>
  <li>Python</li>
  <li>JavaScript</li>
  <li>SQL</li>
  <li>C++</li>
</ol>`,
        quiz: {
          question: 'HTML වල bullet list එකක් හදන්නේ මොන tag එකෙන්ද?',
          options: ['<ol>', '<ul>', '<list>', '<bl>'],
          answerIndex: 1,
          explanation: '<ul> (unordered list) මගින් bullet ලැයිස්තු නිර්මාණය වේ.',
        },
      },
      {
        id: 'html-3',
        number: 3,
        title: 'CSS වර්ණ සහ Box Model',
        durationMin: 9,
        xpReward: 25,
        summary: 'Padding, Border, Margin සහ වර්ණ වලින් ලස්සන cards නිර්මාණය කිරීම.',
        paragraphs: [
          'CSS වලින් HTML වලට වර්ණ, අකුරු හැඩ, ඉඩකඩ (spacing) එකතු කරනවා.',
          'හැම HTML element එකක්ම පෙට්ටියක් වගේ: ඇතුළත ඉඩ padding, මායිම border, පිටත ඉඩ margin වේ.',
        ],
        challenge: 'Card එකේ background පාට සහ button එකේ border-radius එක වෙනස් කරලා බලන්න.',
        starterCode: `<style>
  body {
    font-family: sans-serif;
    background: #f1f5f9;
    padding: 24px;
  }
  .card {
    background: white;
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    padding: 20px;
    max-width: 300px;
  }
  .cta {
    background: #0284c7;
    color: white;
    border: none;
    padding: 10px 16px;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 8px;
  }
</style>

<div class="card">
  <h3 style="margin:0 0 8px 0;">සිංහලෙන් CSS</h3>
  <p style="margin:0;color:#475569;font-size:14px;">Padding සහ border පාවිච්චි කරලා පිළිවෙළට හදපු card එකක්.</p>
  <button class="cta">අරඹන්න</button>
</div>`,
        solutionCode: `<style>
  .box { background: #ecfeff; border: 1px solid #06b6d4; padding: 18px; border-radius: 16px; }
</style>
<div class="box">මගේ අලුත් Box Model නිර්මාණය!</div>`,
        quiz: {
          question: 'Box එකක border එක සහ ඇතුළත text එක අතර ඉඩට කියන්නේ මොකක්ද?',
          options: ['margin', 'padding', 'gap', 'float'],
          answerIndex: 1,
          explanation: 'border එක ඇතුළත ඇති ඉඩ padding වන අතර border එකෙන් පිටත ඉඩ margin වේ.',
        },
      },
      {
        id: 'html-4',
        number: 4,
        title: 'Forms සහ Input Fields',
        durationMin: 8,
        xpReward: 25,
        summary: 'පරිශීලකයන්ගෙන් දත්ත ලබා ගන්න text inputs සහ buttons සැකසීම.',
        paragraphs: [
          'Login, Register, Contact වගේ හැම වෙබ් පිටුවකම <input>, <label> සහ <button> පාවිච්චි කරනවා.',
        ],
        challenge: 'Email input එකකුත් form එකට එකතු කරන්න.',
        starterCode: `<style>
  body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
  label { display: block; font-size: 13px; margin-bottom: 4px; color: #334155; }
  input {
    width: 100%; max-width: 280px;
    padding: 8px 10px; border: 1px solid #cbd5e1;
    border-radius: 6px; margin-bottom: 12px; display: block;
  }
  button {
    background: #059669; color: white; border: none;
    padding: 9px 18px; border-radius: 6px; cursor: pointer;
  }
</style>

<form onsubmit="return false;">
  <label>ඔබේ නම</label>
  <input type="text" placeholder="උදා: කසුන් පෙරේරා" />
  <button type="submit">යවන්න</button>
</form>`,
        solutionCode: `<label>ඊමේල් ලිපිනය</label>
<input type="email" placeholder="name@example.com" />`,
        quiz: {
          question: 'Input box එකක් ඇතුළේ ලා පාටින් පෙන්වන උදාහරණ text එක දාන්නේ මොන attribute එකෙන්ද?',
          options: ['hint', 'placeholder', 'sample', 'value'],
          answerIndex: 1,
          explanation: 'placeholder attribute එකෙන් input box එක හිස් වෙලාවට මග පෙන්වන text එක පෙන්වයි.',
        },
      },
      {
        id: 'html-5',
        number: 5,
        title: 'CSS Flexbox Layouts',
        durationMin: 10,
        xpReward: 35,
        summary: 'Items තිරස් අතට සහ සිරස් අතට පහසුවෙන් පෙළගැස්වීම.',
        paragraphs: [
          'නවීන වෙබ් layout හදන්න CSS Flexbox ගොඩක් පහසුයි. parent container එකට display: flex; දුන්නාම ඇතුළත boxes එක පෙළට සකස් වෙනවා.',
          'gap එකෙන් ඒ අතර පරතරය සකසන්න පුළුවන්.',
        ],
        challenge: 'justify-content: space-between වෙනුවට center දාලා වෙනස බලන්න.',
        starterCode: `<style>
  body { font-family: sans-serif; padding: 20px; background: #f8fafc; }
  .row {
    display: flex;
    gap: 12px;
    justify-content: space-between;
  }
  .item {
    flex: 1;
    background: #0f172a;
    color: white;
    padding: 18px 12px;
    text-align: center;
    border-radius: 10px;
    font-weight: 600;
  }
</style>

<div class="row">
  <div class="item">Python</div>
  <div class="item">JS</div>
  <div class="item">SQL</div>
</div>`,
        solutionCode: `<style>
  .row { display: flex; gap: 10px; justify-content: center; }
</style>`,
        quiz: {
          question: 'Flexbox layout එකක් සක්‍රිය කරන්න පාවිච්චි කරන CSS property එක මොකක්ද?',
          options: ['layout: flex', 'display: flex', 'position: flex', 'align: row'],
          answerIndex: 1,
          explanation: 'display: flex; මගින් element එකක් flex container එකක් බවට පත් වේ.',
        },
      },
    ],
  },
  {
    id: 'cpp',
    title: 'C++ මූලික සංකල්ප',
    shortName: 'C++',
    category: 'systems_data',
    levelLabel: 'Systems · තර්කනය',
    runner: 'cpp',
    image: '/src/assets/images/course_cpp_visual_1797979520980.jpg',
    imageAlt: 'C++ පද්ධති ක්‍රමලේඛනය නිරූපණය කරන ජ්‍යාමිතික රූපය',
    description: 'ඉතා වේගවත් systems, games සහ විශ්ව විද්‍යාල/OL/AL තරඟ විභාග සඳහා වැදගත් C++ මූලික දැනුම.',
    usedFor: 'Game Engines, Competitive Coding, Operating Systems, Robotics',
    lessons: [
      {
        id: 'cpp-1',
        number: 1,
        title: 'C++ හැඳින්වීම සහ cout',
        durationMin: 7,
        xpReward: 25,
        summary: 'C++ program එකක මූලික ව්‍යුහය සහ output පෙන්වන හැටි.',
        paragraphs: [
          'C++ කියන්නේ ඉතාම වේගවත් programming භාෂාවක්. හැම C++ program එකක්ම පටන් ගන්නේ int main() function එකෙන්.',
          'තිරයේ output එකක් පෙන්වන්න cout << පාවිච්චි කරනවා. හැම statement එකක්ම ; (semicolon) එකකින් අවසන් කළ යුතුයි.',
        ],
        challenge: 'තවත් cout පේළියක් එකතු කරලා ඔබේ නගරය print කරන්න.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    cout << "ආයුබෝවන් C++!" << endl;
    cout << "මම මූලික දේවල් ඉගෙන ගන්නවා." << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    cout << "ආයුබෝවන් C++!" << endl;
    cout << "මගේ නගරය කොළඹ" << endl;
    return 0;
}`,
        quiz: {
          question: 'C++ වල හැම statement එකක්ම අවසන් කළ යුතු ලකුණ මොකක්ද?',
          options: [':', ';', '.', ','],
          answerIndex: 1,
          explanation: 'C++ වල සෑම ප්‍රකාශනයක්ම ; (semicolon) එකකින් අවසන් විය යුතුයි.',
        },
      },
      {
        id: 'cpp-2',
        number: 2,
        title: 'Variables සහ Data Types',
        durationMin: 8,
        xpReward: 25,
        summary: 'int, double, string සහ bool භාවිතය.',
        paragraphs: [
          'Python වගේ නෙවෙයි, C++ වල variable එකක් හදනකොටම ඒකේ data type එක (int, double, string, bool) කියන්න ඕනේ.',
        ],
        challenge: 'a සහ b variable දෙකේ ගුණිතය print කරන්න.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    string name = "දිනුක";
    int age = 19;
    double gpa = 3.75;

    cout << "නම: " << name << endl;
    cout << "වයස: " << age << endl;
    cout << "GPA: " << gpa << endl;
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a = 6;
    int b = 7;
    cout << "ගුණිතය: " << a * b << endl;
    return 0;
}`,
        quiz: {
          question: 'C++ වල දශම සංඛ්‍යාවක් ගබඩා කරන්න වඩාත් සුදුසු data type එක මොකක්ද?',
          options: ['int', 'double', 'char', 'bool'],
          answerIndex: 1,
          explanation: 'දශම සංඛ්‍යා සඳහා double (හෝ float) භාවිතා කරයි.',
        },
      },
      {
        id: 'cpp-3',
        number: 3,
        title: 'if / else කොන්දේසි',
        durationMin: 8,
        xpReward: 30,
        summary: 'C++ වල තීරණ ගැනීමේ තර්කනය.',
        paragraphs: [
          'C++ වල if කොන්දේසිය () ඇතුළේ ලියා ඊට අදාළ code එක { } ඇතුළේ ලියනවා.',
        ],
        challenge: 'score අගය 35 කරලා Run කරලා බලන්න.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int score = 78;
    if (score >= 50) {
        cout << "ඔබ විභාගය සමත්!" << endl;
    } else {
        cout << "නැවත උත්සාහ කරන්න." << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    int score = 35;
    if (score >= 50) {
        cout << "ඔබ විභාගය සමත්!" << endl;
    } else {
        cout << "නැවත උත්සාහ කරන්න." << endl;
    }
    return 0;
}`,
        quiz: {
          question: 'C++ වල if කොන්දේසිය ලියන්නේ කුමන වරහන් ඇතුළේද?',
          options: ['{ }', '[ ]', '( )', '< >'],
          answerIndex: 2,
          explanation: 'if කොන්දේසිය සෑම විටම ( ) වරහන් ඇතුළේ ලියයි.',
        },
      },
      {
        id: 'cpp-4',
        number: 4,
        title: 'for Loops',
        durationMin: 9,
        xpReward: 30,
        summary: 'ආරම්භය, කොන්දේසිය සහ වැඩිවීම එකම පේළියකින්.',
        paragraphs: [
          'for (int i = 1; i <= 5; i++) කියන්නේ i 1න් පටන් අරන් 5 දක්වා එක බැගින් වැඩි වෙමින් ධාවනය වෙන්න කියන එකයි.',
        ],
        challenge: '1 ඉඳන් 10 දක්වා අංක print වෙන විදිහට loop එක වෙනස් කරන්න.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << "අංකය: " << i << endl;
    }
    return 0;
}`,
        solutionCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        cout << "අංකය: " << i << endl;
    }
    return 0;
}`,
        quiz: {
          question: 'i++ යන්නෙන් අදහස් වන්නේ මොකක්ද?',
          options: ['i දෙගුණ කරන්න', 'i න් 1ක් අඩු කරන්න', 'i ට 1ක් එකතු කරන්න', 'i 0 කරන්න'],
          answerIndex: 2,
          explanation: 'i++ මගින් variable එකේ අගය 1කින් වැඩි කරයි.',
        },
      },
    ],
  },
  {
    id: 'sql',
    title: 'SQL Databases',
    shortName: 'SQL',
    category: 'systems_data',
    levelLabel: 'Data · Backend',
    runner: 'sql',
    image: '/src/assets/images/course_sql_visual_1797979520769.jpg',
    imageAlt: 'SQL දත්ත සමුදායන් නිරූපණය කරන ජ්‍යාමිතික රූපය',
    description: 'ඇත්ත sample දත්ත වගු (students, products) මත සජීවීව SQL queries run කරලා database ඉගෙන ගන්න.',
    usedFor: 'Databases, Analytics, Backend Systems, Reporting',
    lessons: [
      {
        id: 'sql-1',
        number: 1,
        title: 'SELECT සහ FROM',
        durationMin: 6,
        xpReward: 25,
        summary: 'වගුවක (table) තියෙන දත්ත කියවාගැනීම.',
        paragraphs: [
          'SQL (Structured Query Language) කියන්නේ Database වල තියෙන දත්ත සොයන්න, පෙරන්න සහ ගණනය කරන්න පාවිච්චි කරන භාෂාව.',
          'SELECT * FROM students; කියන්නේ students වගුවේ තියෙන සියලුම columns සහ rows පෙන්වන්න කියන එකයි.',
        ],
        syntaxNotes: [
          { code: 'SELECT *', meaning: 'සියලුම columns තෝරයි' },
          { code: 'FROM students', meaning: 'students වගුවෙන් දත්ත ගනී' },
        ],
        challenge: 'products වගුවේ සියලු දත්ත බලන්න query එක වෙනස් කරලා Run කරන්න.',
        starterCode: `SELECT * FROM students;`,
        solutionCode: `SELECT * FROM products;`,
        quiz: {
          question: 'Table එකක සියලුම columns තෝරා ගන්න පාවිච්චි කරන සංකේතය මොකක්ද?',
          options: ['#', '*', 'ALL', '&'],
          answerIndex: 1,
          explanation: 'SELECT * මගින් වගුවක සියලුම columns තෝරා ගත හැක.',
        },
      },
      {
        id: 'sql-2',
        number: 2,
        title: 'WHERE මගින් දත්ත පෙරීම',
        durationMin: 8,
        xpReward: 25,
        summary: 'අවශ්‍ය කොන්දේසියට ගැළපෙන පේළි පමණක් තෝරාගැනීම.',
        paragraphs: [
          'විශාල දත්ත ප්‍රමාණයකින් අපිට ඕනේ කරන දත්ත විතරක් ගන්න WHERE clause එක පාවිච්චි කරනවා.',
          'කොන්දේසි දෙකක් එකට බලන්න AND හෝ OR පාවිච්චි කරන්න පුළුවන්.',
        ],
        challenge: 'marks 85ට වැඩි Python හදාරන සිසුන් පමණක් සොයන්න.',
        starterCode: `SELECT name, city, marks
FROM students
WHERE marks >= 85;`,
        solutionCode: `SELECT name, course, marks
FROM students
WHERE marks > 85 AND course = 'Python';`,
        quiz: {
          question: 'SQL query එකක පේළි පෙරන්න (filter කරන්න) පාවිච්චි කරන්නේ මොකක්ද?',
          options: ['FILTER', 'WHERE', 'WHEN', 'CHECK'],
          answerIndex: 1,
          explanation: 'WHERE clause එකෙන් කොන්දේසි වලට ගැළපෙන rows පමණක් ලබා දෙයි.',
        },
      },
      {
        id: 'sql-3',
        number: 3,
        title: 'ORDER BY සහ LIMIT',
        durationMin: 8,
        xpReward: 30,
        summary: 'දත්ත පිළිවෙළකට සකසා ඉහළම ප්‍රතිඵල තෝරාගැනීම.',
        paragraphs: [
          'ORDER BY මගින් දත්ත අඩුම අගයේ සිට වැඩිම අගයට (ASC) හෝ වැඩිම අගයේ සිට අඩුම අගයට (DESC) සකසන්න පුළුවන්.',
          'LIMIT එකෙන් පෙන්වන පේළි ගණන සීමා කරන්න පුළුවන්.',
        ],
        challenge: 'වැඩිම ලකුණු ගත් ඉහළම සිසුන් 3 දෙනා පමණක් පෙන්වන්න.',
        starterCode: `SELECT name, course, marks
FROM students
ORDER BY marks DESC
LIMIT 5;`,
        solutionCode: `SELECT name, course, marks
FROM students
ORDER BY marks DESC
LIMIT 3;`,
        quiz: {
          question: 'වැඩිම අගයේ සිට අඩුම අගයට sort කරන්න පාවිච්චි කරන්නේ?',
          options: ['ASC', 'TOP', 'DESC', 'DOWN'],
          answerIndex: 2,
          explanation: 'DESC (Descending) මගින් විශාල අගයේ සිට කුඩා අගයට සකසයි.',
        },
      },
      {
        id: 'sql-4',
        number: 4,
        title: 'COUNT, AVG, MAX සහ MIN',
        durationMin: 9,
        xpReward: 35,
        summary: 'දත්ත සමූහයක සාමාන්‍යය, එකතුව සහ ගණන සෙවීම.',
        paragraphs: [
          'Aggregate functions මගින් මුළු වගුවකම තියෙන දත්ත එකපාර සාරාංශ කරන්න පුළුවන්. AS යොදලා අලුත් column නමක් දෙන්න පුළුවන්.',
        ],
        challenge: 'products වගුවේ මුළු භාණ්ඩ ගණන සහ වැඩිම මිල (MAX(price_lkr)) සොයන්න.',
        starterCode: `SELECT COUNT(*) AS total_students,
       AVG(marks) AS avg_marks,
       MAX(marks) AS top_mark
FROM students;`,
        solutionCode: `SELECT COUNT(*) AS total_items,
       MAX(price_lkr) AS highest_price,
       MIN(price_lkr) AS lowest_price
FROM products;`,
        quiz: {
          question: 'Table එකක තියෙන මුළු පේළි ගණන සොයන්න පාවිච්චි කරන්නේ?',
          options: ['SUM(*)', 'COUNT(*)', 'TOTAL(*)', 'LENGTH(*)'],
          answerIndex: 1,
          explanation: 'COUNT(*) මගින් query එකට ගැළපෙන මුළු rows ගණන ලබා දෙයි.',
        },
      },
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getTotalLessonsCount(): number {
  return COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
}
