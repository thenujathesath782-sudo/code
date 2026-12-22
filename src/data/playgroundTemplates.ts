import { RunnerType } from '../types';

export interface PlaygroundPreset {
  runner: RunnerType;
  label: string;
  description: string;
  defaultCode: string;
}

export const PLAYGROUND_PRESETS: PlaygroundPreset[] = [
  {
    runner: 'python',
    label: 'Python',
    description: 'print, variables, f-strings, if/elif/else, loops, lists, functions',
    defaultCode: `# Python Playground - ඔයාගේ code මෙතන අත්හදා බලන්න
students = ["කසුන්", "නිමේෂා", "දිනුක", "හිරුණි"]

def welcome(name):
    return f"ආයුබෝවන් {name}! CodeSinhalen වෙත සාදරයෙන් පිළිගනිමු."

for s in students:
    print(welcome(s))

marks = [86, 92, 74, 95]
print("සාමාන්‍ය ලකුණ:", sum(marks) / len(marks))`,
  },
  {
    runner: 'javascript',
    label: 'JavaScript',
    description: 'Sandboxed browser console execution',
    defaultCode: `// JavaScript Playground
const languages = ["Python", "JavaScript", "HTML & CSS", "C++", "SQL"];

console.log("ඉගෙන ගත හැකි භාෂා ගණන:", languages.length);

languages.forEach((lang, index) => {
  console.log(\`\${index + 1}. \${lang}\`);
});`,
  },
  {
    runner: 'html',
    label: 'HTML & CSS',
    description: 'Live preview sandbox',
    defaultCode: `<style>
  body {
    font-family: system-ui, sans-serif;
    background: #f1f5f9;
    display: flex;
    justify-content: center;
    padding: 28px;
    margin: 0;
  }
  .profile {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 14px;
    padding: 24px;
    max-width: 340px;
    width: 100%;
    text-align: center;
  }
  h2 { margin: 0 0 8px 0; color: #0f172a; }
  p { margin: 0 0 16px 0; color: #475569; font-size: 14px; line-height: 1.6; }
  button {
    background: #0284c7;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }
</style>

<div class="profile">
  <h2>සිංහලෙන් Web Design</h2>
  <p>HTML සහ CSS වෙනස් කරලා ක්ෂණිකව ප්‍රතිඵලය මෙතනින් බලන්න.</p>
  <button>සුපිරි!</button>
</div>`,
  },
  {
    runner: 'cpp',
    label: 'C++',
    description: 'Beginner cout, variables, if/else, for loops simulator',
    defaultCode: `#include <iostream>
using namespace std;

int main() {
    cout << "C++ Playground" << endl;
    for (int i = 1; i <= 5; i++) {
        cout << "Square of " << i << " = " << i * i << endl;
    }
    return 0;
}`,
  },
  {
    runner: 'sql',
    label: 'SQL',
    description: 'Real query runner on students & products tables',
    defaultCode: `SELECT name, city, course, marks
FROM students
WHERE marks >= 80
ORDER BY marks DESC;`,
  },
];
