import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Play, Terminal } from 'lucide-react';
import { COURSES, HERO_IMAGE, getTotalLessonsCount } from '../data/courses';
import { AppView, Course, UserProgress } from '../types';
import { SafeImage } from './SafeImage';
import { CodePlayground } from './CodePlayground';

interface HomeViewProps {
  progress: UserProgress;
  onOpenCourse: (courseId: string) => void;
  onNavigate: (view: AppView) => void;
  onStartLearning: () => void;
}

const QUICK_TRY_STARTER = `# මේක දැන්ම වෙනස් කරලා Run කරන්න!
name = "ලංකාවේ අලුත් Coder"
languages = ["Python", "JavaScript", "HTML & CSS", "C++", "SQL"]

print(f"ආයුබෝවන් {name}!")
print(f"ඔබට සිංහලෙන් ඉගෙන ගත හැකි භාෂා {len(languages)}ක් තියෙනවා:")
for lang in languages:
    print("-", lang)`;

export function HomeView({ progress, onOpenCourse, onNavigate, onStartLearning }: HomeViewProps) {
  const [tryCode, setTryCode] = useState(QUICK_TRY_STARTER);
  const totalLessons = getTotalLessonsCount();
  const completedCount = progress.completedLessons.length;
  const overallPct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Hero Split Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-sky-600 dark:text-sky-400 mb-3">
              සිංහලෙන් ප්‍රායෝගික ක්‍රමලේඛන අධ්‍යාපනය
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.28] text-slate-900 dark:text-slate-50 mb-5">
              මුල ඉඳලම සිංහලෙන් Programming ඉගෙන ගන්න
            </h1>
            <p className="text-base leading-[1.75] text-slate-600 dark:text-slate-300 max-w-[60ch] mb-8">
              Python, JavaScript, HTML &amp; CSS, C++ සහ SQL වැනි භාෂා සරල සිංහල පැහැදිලි කිරීම්,
              සජීවී code editor සහ ප්‍රායෝගික quiz සමඟ පියවරෙන් පියවර ප්‍රගුණ කරන්න.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400 text-white dark:text-slate-950 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{completedCount > 0 ? 'ඊළඟ පාඩම අරඹන්න' : 'Python මුල සිට අරඹන්න'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('playground')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Terminal className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>Playground එකට යන්න</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
              <SafeImage
                src={HERO_IMAGE}
                alt="CodeSinhalen ක්‍රමලේඛන ඉගෙනුම් මේසය"
                fallbackLabel="CodeSinhalen Studio"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-xs text-slate-100">
                <span>පාඨමාලා {COURSES.length} · සම්පූර්ණ පාඩම් {totalLessons}</span>
                <span className="tabular-nums">සිංහල මාධ්‍යයෙන්</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{COURSES.length}</div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">ප්‍රධාන භාෂා පාඨමාලා</div>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {completedCount} / {totalLessons}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">සම්පූර්ණ කළ පාඩම් ({overallPct}%)</div>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{progress.xp} XP</div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">ඔබ උපයාගත් ලකුණු</div>
          </div>
          <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
            <div className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {progress.streakDays} දින
            </div>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">අඛණ්ඩ ඉගෙනුම් දින</div>
          </div>
        </div>
      </section>

      {/* Course Tracks Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
              ඉගෙන ගැනීමට භාෂාවක් තෝරන්න
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5">
              සෑම පාඨමාලාවකම සිංහල පැහැදිලි කිරීම්, code editor සහ quiz ඇතුළත් වේ.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>සියලු පාඨමාලා බලන්න</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course: Course) => {
            const total = course.lessons.length;
            const done = course.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onOpenCourse(course.id)}
                className="group text-left flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A2C] overflow-hidden hover:border-sky-500/70 dark:hover:border-sky-400/70 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <SafeImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackLabel={course.shortName}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex-1 flex flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>{course.levelLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">පාඩම් {total}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1 mb-5">
                    {course.description}
                  </p>
                  <div className="space-y-2 mt-auto">
                    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-600 dark:bg-sky-400 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span>සම්පූර්ණයි {done} / {total}</span>
                      <span className="font-medium text-sky-600 dark:text-sky-400">
                        {done > 0 ? 'කරගෙන යන්න' : 'ආරම්භ කරන්න'}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Try Live Python Sandbox */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
              කිසිවක් install නොකර දැන්ම try කරන්න
            </h2>
            <p className="text-sm sm:text-base leading-[1.75] text-slate-600 dark:text-slate-300">
              පරිගණකයේ හෝ දුරකථනයේ browser එක ඇතුළෙම code ලියලා ප්‍රතිඵලය ක්ෂණිකව බලන්න පුළුවන්.
              දකුණු පැත්තේ Python code එකේ ඔබේ නම දාලා "Run කරන්න" ඔබන්න.
            </p>
            <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">01. සරල සිංහලෙන් පාඩම්</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    සංකීර්ණ ඉංග්‍රීසි පැහැදිලි කිරීම් වෙනුවට පැහැදිලි සිංහල උදාහරණ.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Play className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">02. එතනම Run කරලා බලන්න</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    Python, JavaScript, HTML/CSS, C++ සහ SQL සියල්ල built-in editor එකේ.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">03. Quiz සහ ප්‍රගති සටහන්</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    ඔබේ XP, සම්පූර්ණ කළ පාඩම් සහ පෞද්ගලික සටහන් ස්වයංක්‍රීයව සුරැකේ.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CodePlayground
              runner="python"
              code={tryCode}
              onCodeChange={setTryCode}
              initialCode={QUICK_TRY_STARTER}
              onReset={() => setTryCode(QUICK_TRY_STARTER)}
              editorMinHeight="min-h-[210px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
