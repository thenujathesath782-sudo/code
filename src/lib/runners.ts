import { SQL_TABLES } from '../data/sqlTables';
import { RunResult, SqlQueryResult } from '../types';

type PyValue =
  | string
  | number
  | boolean
  | null
  | PyValue[]
  | { __fn: true; name: string; params: string[]; body: string[]; env: PyEnv };

interface PyEnv {
  vars: Record<string, PyValue>;
  parent?: PyEnv;
}

class BreakSignal {}
class ReturnSignal {
  value: PyValue;
  constructor(value: PyValue) {
    this.value = value;
  }
}

function getVar(env: PyEnv, name: string): PyValue | undefined {
  if (Object.prototype.hasOwnProperty.call(env.vars, name)) {
    return env.vars[name];
  }
  return env.parent ? getVar(env.parent, name) : undefined;
}

function hasVar(env: PyEnv, name: string): boolean {
  if (Object.prototype.hasOwnProperty.call(env.vars, name)) return true;
  return env.parent ? hasVar(env.parent, name) : false;
}

function setVar(env: PyEnv, name: string, value: PyValue): void {
  env.vars[name] = value;
}

function formatPyVal(val: PyValue, inContainer = false): string {
  if (val === null) return 'None';
  if (val === true) return 'True';
  if (val === false) return 'False';
  if (typeof val === 'number') return String(val);
  if (typeof val === 'string') return inContainer ? `'${val}'` : val;
  if (Array.isArray(val)) return `[${val.map((item) => formatPyVal(item, true)).join(', ')}]`;
  return `<function ${val.name}>`;
}

function isTruthy(val: PyValue): boolean {
  if (val === null || val === false) return false;
  if (typeof val === 'number') return val !== 0;
  if (typeof val === 'string') return val.length > 0;
  if (Array.isArray(val)) return val.length > 0;
  return true;
}

function stripInlineComment(line: string): string {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === '\\') {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
    } else {
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '#') return line.slice(0, i);
    }
  }
  return line;
}

function splitTopLevel(input: string, sep = ','): string[] {
  const parts: string[] = [];
  let cur = '';
  let quote: string | null = null;
  let paren = 0;
  let bracket = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      cur += ch;
      if (ch === '\\' && i + 1 < input.length) {
        cur += input[i + 1];
        i++;
        continue;
      }
      if (ch === quote) quote = null;
    } else {
      if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
      } else if (ch === '(') {
        paren++;
        cur += ch;
      } else if (ch === ')') {
        paren--;
        cur += ch;
      } else if (ch === '[') {
        bracket++;
        cur += ch;
      } else if (ch === ']') {
        bracket--;
        cur += ch;
      } else if (ch === sep && paren === 0 && bracket === 0) {
        parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
  }
  if (cur.trim().length > 0) parts.push(cur.trim());
  return parts;
}

// Tokenizer for safe Python expression parsing (zero eval / zero Function)
type TokenType = 'NUMBER' | 'STRING' | 'FSTRING' | 'IDENT' | 'OP' | 'PUNCT';
interface Token {
  type: TokenType;
  value: string;
}

function tokenizePyExpr(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    // f-string
    if ((ch === 'f' || ch === 'F') && (src[i + 1] === '"' || src[i + 1] === "'")) {
      const q = src[i + 1];
      i += 2;
      let str = '';
      while (i < src.length && src[i] !== q) {
        if (src[i] === '\\' && i + 1 < src.length) {
          const next = src[i + 1];
          if (next === 'n') str += '\n';
          else if (next === 't') str += '\t';
          else str += next;
          i += 2;
        } else {
          str += src[i];
          i++;
        }
      }
      if (src[i] !== q) throw new Error('f-string එකක quotation ලකුණ වසා නැත.');
      i++;
      tokens.push({ type: 'FSTRING', value: str });
      continue;
    }
    // string
    if (ch === '"' || ch === "'") {
      const q = ch;
      i++;
      let str = '';
      while (i < src.length && src[i] !== q) {
        if (src[i] === '\\' && i + 1 < src.length) {
          const next = src[i + 1];
          if (next === 'n') str += '\n';
          else if (next === 't') str += '\t';
          else str += next;
          i += 2;
        } else {
          str += src[i];
          i++;
        }
      }
      if (src[i] !== q) throw new Error('Text (string) එකක quotation ලකුණ වසා නැත.');
      i++;
      tokens.push({ type: 'STRING', value: str });
      continue;
    }
    // number
    if (/[0-9]/.test(ch)) {
      let num = '';
      while (i < src.length && /[0-9.]/.test(src[i])) {
        num += src[i];
        i++;
      }
      tokens.push({ type: 'NUMBER', value: num });
      continue;
    }
    // multi-char operators
    const two = src.slice(i, i + 2);
    if (['==', '!=', '<=', '>=', '//', '**'].includes(two)) {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }
    if ('+-*/%<>'.includes(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }
    if ('()[],.:'.includes(ch)) {
      tokens.push({ type: 'PUNCT', value: ch });
      i++;
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < src.length && /[a-zA-Z0-9_]/.test(src[i])) {
        id += src[i];
        i++;
      }
      tokens.push({ type: 'IDENT', value: id });
      continue;
    }
    throw new Error(`හඳුනාගත නොහැකි සංකේතයක්: '${ch}'`);
  }
  return tokens;
}

export function runPythonCode(code: string): RunResult {
  const startTime = performance.now();
  const outputLines: string[] = [];
  const rawLines = code.replace(/\r/g, '').split('\n');
  let opsCount = 0;
  const MAX_OPS = 5000;

  const checkLoopGuard = () => {
    opsCount++;
    if (opsCount > MAX_OPS) {
      throw new Error('Loop එක වැඩි වාර ගණනක් ධාවනය වූ නිසා ආරක්ෂාව සඳහා නවත්වන ලදී.');
    }
  };

  const rootEnv: PyEnv = { vars: {} };

  const evalFString = (template: string, env: PyEnv): string => {
    return template.replace(/\{([^{}]+)\}/g, (_match, inner: string) => {
      const val = evalExpr(inner.trim(), env);
      return formatPyVal(val);
    });
  };

  const callBuiltinOrFn = (name: string, args: PyValue[], kwargs: Record<string, PyValue>): PyValue => {
    if (name === 'print') {
      const sep = typeof kwargs.sep === 'string' ? kwargs.sep : ' ';
      outputLines.push(args.map((a) => formatPyVal(a)).join(sep));
      return null;
    }
    if (name === 'len') {
      const v = args[0];
      if (typeof v === 'string' || Array.isArray(v)) return v.length;
      throw new Error('len() සඳහා text හෝ list එකක් දෙන්න.');
    }
    if (name === 'type') {
      const v = args[0];
      if (v === null) return "<class 'NoneType'>";
      if (typeof v === 'boolean') return "<class 'bool'>";
      if (typeof v === 'string') return "<class 'str'>";
      if (typeof v === 'number') return Number.isInteger(v) ? "<class 'int'>" : "<class 'float'>";
      if (Array.isArray(v)) return "<class 'list'>";
      return "<class 'function'>";
    }
    if (name === 'int') {
      const n = Number(args[0]);
      if (Number.isNaN(n)) throw new Error(`'${formatPyVal(args[0])}' සංඛ්‍යාවක් බවට පත් කළ නොහැක.`);
      return Math.trunc(n);
    }
    if (name === 'float') {
      const n = Number(args[0]);
      if (Number.isNaN(n)) throw new Error(`'${formatPyVal(args[0])}' දශම සංඛ්‍යාවක් බවට පත් කළ නොහැක.`);
      return n;
    }
    if (name === 'str') return formatPyVal(args[0]);
    if (name === 'bool') return isTruthy(args[0]);
    if (name === 'abs') return Math.abs(Number(args[0]));
    if (name === 'round') {
      const digits = args.length > 1 ? Number(args[1]) : 0;
      const factor = 10 ** digits;
      return Math.round(Number(args[0]) * factor) / factor;
    }
    if (name === 'sum') {
      const arr = Array.isArray(args[0]) ? args[0] : args;
      return arr.reduce<number>((acc, cur) => acc + Number(cur), 0);
    }
    if (name === 'max') {
      const arr = Array.isArray(args[0]) && args.length === 1 ? args[0] : args;
      return Math.max(...arr.map(Number));
    }
    if (name === 'min') {
      const arr = Array.isArray(args[0]) && args.length === 1 ? args[0] : args;
      return Math.min(...arr.map(Number));
    }
    if (name === 'range') {
      const nums = args.map(Number);
      let s = 0;
      let e = 0;
      let step = 1;
      if (nums.length === 1) {
        e = nums[0];
      } else if (nums.length === 2) {
        s = nums[0];
        e = nums[1];
      } else if (nums.length >= 3) {
        s = nums[0];
        e = nums[1];
        step = nums[2];
      }
      if (step === 0) throw new Error('range() හි step අගය 0 විය නොහැක.');
      const res: number[] = [];
      if (step > 0) {
        for (let x = s; x < e && res.length < 500; x += step) res.push(x);
      } else {
        for (let x = s; x > e && res.length < 500; x += step) res.push(x);
      }
      return res;
    }

    const fn = getVar(rootEnv, name);
    if (fn && typeof fn === 'object' && !Array.isArray(fn) && fn.__fn) {
      const localEnv: PyEnv = { vars: {}, parent: fn.env };
      fn.params.forEach((p, idx) => {
        localEnv.vars[p] = idx < args.length ? args[idx] : null;
      });
      try {
        execBlock(fn.body, localEnv);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value;
        throw sig;
      }
      return null;
    }

    throw new Error(`'${name}' කියන function එක හඳුනාගත නොහැක.`);
  };

  const evalExpr = (raw: string, env: PyEnv): PyValue => {
    const tokens = tokenizePyExpr(raw);
    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const parseOr = (): PyValue => {
      let left = parseAnd();
      while (peek()?.type === 'IDENT' && peek()?.value === 'or') {
        consume();
        const right = parseAnd();
        left = isTruthy(left) ? left : right;
      }
      return left;
    };

    const parseAnd = (): PyValue => {
      let left = parseNot();
      while (peek()?.type === 'IDENT' && peek()?.value === 'and') {
        consume();
        const right = parseNot();
        left = isTruthy(left) ? right : left;
      }
      return left;
    };

    const parseNot = (): PyValue => {
      if (peek()?.type === 'IDENT' && peek()?.value === 'not') {
        consume();
        return !isTruthy(parseNot());
      }
      return parseCompare();
    };

    const parseCompare = (): PyValue => {
      let left = parseAdd();
      while (peek()) {
        const tk = peek();
        if (tk.type === 'OP' && ['==', '!=', '<', '<=', '>', '>='].includes(tk.value)) {
          const op = consume().value;
          const right = parseAdd();
          if (op === '==') left = left === right;
          else if (op === '!=') left = left !== right;
          else if (op === '<') left = Number(left) < Number(right);
          else if (op === '<=') left = Number(left) <= Number(right);
          else if (op === '>') left = Number(left) > Number(right);
          else if (op === '>=') left = Number(left) >= Number(right);
        } else if (tk.type === 'IDENT' && tk.value === 'in') {
          consume();
          const right = parseAdd();
          if (typeof right === 'string') left = right.includes(String(left));
          else if (Array.isArray(right)) left = right.includes(left);
          else left = false;
        } else {
          break;
        }
      }
      return left;
    };

    const parseAdd = (): PyValue => {
      let left = parseMul();
      while (peek()?.type === 'OP' && (peek()?.value === '+' || peek()?.value === '-')) {
        const op = consume().value;
        const right = parseMul();
        if (op === '+') {
          if (typeof left === 'string' || typeof right === 'string') {
            if (typeof left !== 'string' || typeof right !== 'string') {
              throw new Error('Text එකකට අංකයක් කෙළින්ම + කරන්න බෑ. str() පාවිච්චි කරන්න.');
            }
            left = left + right;
          } else if (Array.isArray(left) && Array.isArray(right)) {
            left = [...left, ...right];
          } else {
            left = Number(left) + Number(right);
          }
        } else {
          left = Number(left) - Number(right);
        }
      }
      return left;
    };

    const parseMul = (): PyValue => {
      let left = parseUnary();
      while (peek()?.type === 'OP' && ['*', '/', '//', '%', '**'].includes(peek()?.value || '')) {
        const op = consume().value;
        const right = parseUnary();
        if (op === '*') {
          if (typeof left === 'string' && typeof right === 'number') left = left.repeat(Math.max(0, Math.min(50, Math.trunc(right))));
          else if (typeof left === 'number' && typeof right === 'string') left = right.repeat(Math.max(0, Math.min(50, Math.trunc(left))));
          else left = Number(left) * Number(right);
        } else if (op === '/') {
          if (Number(right) === 0) throw new Error('0 න් බෙදීම කළ නොහැක (ZeroDivisionError).');
          left = Number(left) / Number(right);
        } else if (op === '//') {
          if (Number(right) === 0) throw new Error('0 න් බෙදීම කළ නොහැක (ZeroDivisionError).');
          left = Math.floor(Number(left) / Number(right));
        } else if (op === '%') {
          left = Number(left) % Number(right);
        } else if (op === '**') {
          left = Number(left) ** Number(right);
        }
      }
      return left;
    };

    const parseUnary = (): PyValue => {
      if (peek()?.type === 'OP' && peek()?.value === '-') {
        consume();
        return -Number(parseUnary());
      }
      if (peek()?.type === 'OP' && peek()?.value === '+') {
        consume();
        return Number(parseUnary());
      }
      return parsePostfix();
    };

    const parsePostfix = (): PyValue => {
      let value = parsePrimary();
      while (peek()) {
        if (peek().type === 'PUNCT' && peek().value === '[') {
          consume();
          const idxVal = parseOr();
          if (peek()?.value !== ']') throw new Error('"]" ලකුණ අඩුයි.');
          consume();
          const idxNum = Math.trunc(Number(idxVal));
          if (Array.isArray(value)) {
            const resolved = idxNum < 0 ? value.length + idxNum : idxNum;
            if (resolved < 0 || resolved >= value.length) throw new Error(`List index (${idxNum}) පරාසයෙන් පිටතයි.`);
            value = value[resolved];
          } else if (typeof value === 'string') {
            const resolved = idxNum < 0 ? value.length + idxNum : idxNum;
            if (resolved < 0 || resolved >= value.length) throw new Error(`String index (${idxNum}) පරාසයෙන් පිටතයි.`);
            value = value[resolved];
          } else {
            throw new Error('මේ දත්ත වර්ගයට index [ ] පාවිච්චි කළ නොහැක.');
          }
        } else if (peek().type === 'PUNCT' && peek().value === '.') {
          consume();
          const method = consume();
          if (!method || method.type !== 'IDENT') throw new Error('Method නමක් බලාපොරොත්තු වේ.');
          if (peek()?.value === '(') {
            consume();
            const args: PyValue[] = [];
            while (peek() && peek().value !== ')') {
              args.push(parseOr());
              if (peek()?.value === ',') consume();
            }
            if (peek()?.value !== ')') throw new Error('")" ලකුණ අඩුයි.');
            consume();
            if (Array.isArray(value) && method.value === 'append') {
              value.push(args[0]);
              value = null;
            } else if (Array.isArray(value) && method.value === 'pop') {
              value = value.pop() ?? null;
            } else if (typeof value === 'string' && method.value === 'upper') {
              value = value.toUpperCase();
            } else if (typeof value === 'string' && method.value === 'lower') {
              value = value.toLowerCase();
            } else if (typeof value === 'string' && method.value === 'strip') {
              value = value.trim();
            } else if (typeof value === 'string' && method.value === 'replace') {
              value = value.replaceAll(String(args[0] ?? ''), String(args[1] ?? ''));
            } else {
              throw new Error(`'.${method.value}()' method එක හඳුනාගත නොහැක.`);
            }
          } else {
            throw new Error(`'.${method.value}' method එකට () දාන්න.`);
          }
        } else {
          break;
        }
      }
      return value;
    };

    const parsePrimary = (): PyValue => {
      const tk = peek();
      if (!tk) throw new Error('අසම්පූර්ණ Python expression එකක්.');
      if (tk.type === 'NUMBER') {
        consume();
        return Number(tk.value);
      }
      if (tk.type === 'STRING') {
        consume();
        return tk.value;
      }
      if (tk.type === 'FSTRING') {
        consume();
        return evalFString(tk.value, env);
      }
      if (tk.type === 'PUNCT' && tk.value === '(') {
        consume();
        const inner = parseOr();
        if (peek()?.value !== ')') throw new Error('")" ලකුණ වසා නැත.');
        consume();
        return inner;
      }
      if (tk.type === 'PUNCT' && tk.value === '[') {
        consume();
        const items: PyValue[] = [];
        while (peek() && peek().value !== ']') {
          items.push(parseOr());
          if (peek()?.value === ',') consume();
        }
        if (peek()?.value !== ']') throw new Error('"]" ලකුණ වසා නැත.');
        consume();
        return items;
      }
      if (tk.type === 'IDENT') {
        consume();
        if (tk.value === 'True') return true;
        if (tk.value === 'False') return false;
        if (tk.value === 'None') return null;

        // function call
        if (peek()?.type === 'PUNCT' && peek()?.value === '(') {
          consume();
          const args: PyValue[] = [];
          const kwargs: Record<string, PyValue> = {};
          while (peek() && peek().value !== ')') {
            args.push(parseOr());
            if (peek()?.value === ',') consume();
          }
          if (peek()?.value !== ')') throw new Error('")" ලකුණ වසා නැත.');
          consume();
          // Also check user function in local env first
          const localFn = getVar(env, tk.value);
          if (localFn && typeof localFn === 'object' && !Array.isArray(localFn) && localFn.__fn) {
            const localEnv: PyEnv = { vars: {}, parent: localFn.env };
            localFn.params.forEach((p, idx) => {
              localEnv.vars[p] = idx < args.length ? args[idx] : null;
            });
            try {
              execBlock(localFn.body, localEnv);
            } catch (sig) {
              if (sig instanceof ReturnSignal) return sig.value;
              throw sig;
            }
            return null;
          }
          return callBuiltinOrFn(tk.value, args, kwargs);
        }

        if (!hasVar(env, tk.value)) {
          throw new Error(`'${tk.value}' කියන variable එක හඳුනාගත නොහැක (NameError).`);
        }
        return getVar(env, tk.value) ?? null;
      }
      throw new Error(`අනපේක්ෂිත සංකේතයක්: '${tk.value}'`);
    };

    const result = parseOr();
    if (pos < tokens.length) {
      throw new Error(`අනපේක්ෂිත කොටසක්: '${tokens[pos].value}'`);
    }
    return result;
  };

  const getIndent = (line: string): number => {
    let count = 0;
    for (const ch of line) {
      if (ch === ' ') count++;
      else if (ch === '\t') count += 4;
      else break;
    }
    return count;
  };

  const collectBlock = (lines: string[], startIndex: number, parentIndent: number): { body: string[]; nextIndex: number } => {
    const body: string[] = [];
    let idx = startIndex;
    while (idx < lines.length) {
      const cleaned = stripInlineComment(lines[idx]);
      if (cleaned.trim() === '') {
        idx++;
        continue;
      }
      const indent = getIndent(cleaned);
      if (indent <= parentIndent) break;
      body.push(lines[idx]);
      idx++;
    }
    return { body, nextIndex: idx };
  };

  const execBlock = (lines: string[], env: PyEnv): void => {
    let i = 0;
    while (i < lines.length) {
      checkLoopGuard();
      const rawLine = lines[i];
      const cleaned = stripInlineComment(rawLine);
      const trimmed = cleaned.trim();
      if (!trimmed) {
        i++;
        continue;
      }
      const indent = getIndent(cleaned);

      // def func(params):
      const defMatch = trimmed.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*:$/);
      if (defMatch) {
        const fnName = defMatch[1];
        const params = defMatch[2]
          .split(',')
          .map((p) => p.trim())
          .filter(Boolean);
        const { body, nextIndex } = collectBlock(lines, i + 1, indent);
        setVar(env, fnName, { __fn: true, name: fnName, params, body, env });
        i = nextIndex;
        continue;
      }

      // return
      if (trimmed === 'return' || trimmed.startsWith('return ')) {
        const expr = trimmed.slice(6).trim();
        throw new ReturnSignal(expr ? evalExpr(expr, env) : null);
      }

      if (trimmed === 'break') {
        throw new BreakSignal();
      }

      if (trimmed === 'pass') {
        i++;
        continue;
      }

      // if / elif / else
      const ifMatch = trimmed.match(/^if\s+(.+)\s*:$/);
      if (ifMatch) {
        const branches: Array<{ cond: string | null; body: string[] }> = [];
        const firstBlock = collectBlock(lines, i + 1, indent);
        branches.push({ cond: ifMatch[1], body: firstBlock.body });
        let cursor = firstBlock.nextIndex;

        while (cursor < lines.length) {
          const nextClean = stripInlineComment(lines[cursor]);
          const nextTrim = nextClean.trim();
          if (!nextTrim) {
            cursor++;
            continue;
          }
          if (getIndent(nextClean) !== indent) break;
          const elifMatch = nextTrim.match(/^elif\s+(.+)\s*:$/);
          if (elifMatch) {
            const b = collectBlock(lines, cursor + 1, indent);
            branches.push({ cond: elifMatch[1], body: b.body });
            cursor = b.nextIndex;
            continue;
          }
          if (nextTrim === 'else:') {
            const b = collectBlock(lines, cursor + 1, indent);
            branches.push({ cond: null, body: b.body });
            cursor = b.nextIndex;
            break;
          }
          break;
        }

        for (const br of branches) {
          if (br.cond === null || isTruthy(evalExpr(br.cond, env))) {
            execBlock(br.body, env);
            break;
          }
        }
        i = cursor;
        continue;
      }

      // for x in expr:
      const forMatch = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+(.+)\s*:$/);
      if (forMatch) {
        const varName = forMatch[1];
        const iterable = evalExpr(forMatch[2], env);
        const { body, nextIndex } = collectBlock(lines, i + 1, indent);
        const items: PyValue[] = Array.isArray(iterable)
          ? iterable
          : typeof iterable === 'string'
            ? iterable.split('')
            : [];
        if (!Array.isArray(iterable) && typeof iterable !== 'string') {
          throw new Error('for loop එකකට range(), list එකක් හෝ text එකක් දෙන්න.');
        }
        for (const item of items) {
          checkLoopGuard();
          setVar(env, varName, item);
          try {
            execBlock(body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            throw sig;
          }
        }
        i = nextIndex;
        continue;
      }

      // while cond:
      const whileMatch = trimmed.match(/^while\s+(.+)\s*:$/);
      if (whileMatch) {
        const condExpr = whileMatch[1];
        const { body, nextIndex } = collectBlock(lines, i + 1, indent);
        while (isTruthy(evalExpr(condExpr, env))) {
          checkLoopGuard();
          try {
            execBlock(body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            throw sig;
          }
        }
        i = nextIndex;
        continue;
      }

      // compound assignments: +=, -=, *=
      const augMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
      if (augMatch) {
        const varName = augMatch[1];
        const op = augMatch[2];
        const curVal = getVar(env, varName);
        if (curVal === undefined) throw new Error(`'${varName}' කියන variable එක මුලින් හදන්න.`);
        const rhs = evalExpr(augMatch[3], env);
        if (op === '+=') {
          setVar(env, varName, typeof curVal === 'string' ? curVal + String(rhs) : Number(curVal) + Number(rhs));
        } else if (op === '-=') {
          setVar(env, varName, Number(curVal) - Number(rhs));
        } else if (op === '*=') {
          setVar(env, varName, Number(curVal) * Number(rhs));
        }
        i++;
        continue;
      }

      // normal variable assignment (avoid ==)
      const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=(?!=)\s*(.+)$/);
      if (assignMatch) {
        const varName = assignMatch[1];
        const val = evalExpr(assignMatch[2], env);
        setVar(env, varName, val);
        i++;
        continue;
      }

      // list index assignment: arr[i] = val
      const idxAssign = trimmed.match(/^([a-zA-Z_]\w*)\[(.+)\]\s*=(?!=)\s*(.+)$/);
      if (idxAssign) {
        const arr = getVar(env, idxAssign[1]);
        const idx = Math.trunc(Number(evalExpr(idxAssign[2], env)));
        const val = evalExpr(idxAssign[3], env);
        if (!Array.isArray(arr)) throw new Error(`'${idxAssign[1]}' list එකක් නොවේ.`);
        arr[idx] = val;
        i++;
        continue;
      }

      // expression statement (e.g. print(...), list.append(...), func())
      evalExpr(trimmed, env);
      i++;
    }
  };

  try {
    execBlock(rawLines, rootEnv);
    return {
      outputLines,
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  } catch (err) {
    return {
      outputLines,
      error: err instanceof Error ? err.message : 'Python code එක ධාවනය කිරීමේදී දෝෂයක් ඇති විය.',
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }
}

// =========================================================================
// Basic Beginner C++ Simulator (safe, zero eval)
// =========================================================================
export function runCppCode(code: string): RunResult {
  const startTime = performance.now();
  const outputLines: string[] = [];
  let buffer = '';

  const flushLine = () => {
    outputLines.push(buffer);
    buffer = '';
  };

  try {
    const cleaned = code
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .split('\n')
      .map((l) => l.replace(/\/\/.*$/, '').trim())
      .filter((l) => l && !l.startsWith('#include') && !l.startsWith('using namespace'));

    // Extract body inside int main() { ... } if present
    let joined = cleaned.join('\n');
    const mainMatch = joined.match(/int\s+main\s*\([^)]*\)\s*\{([\s\S]*)\}\s*$/);
    if (mainMatch) {
      joined = mainMatch[1];
    }

    const vars: Record<string, string | number | boolean> = {};

    const evalCppExpr = (raw: string): string | number | boolean => {
      const expr = raw.trim();
      if (expr === 'endl' || expr === 'std::endl') return '\n';
      if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
        return expr.slice(1, -1).replace(/\\n/g, '\n');
      }
      if (expr === 'true') return true;
      if (expr === 'false') return false;
      if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
      if (/^[a-zA-Z_]\w*$/.test(expr)) {
        if (Object.prototype.hasOwnProperty.call(vars, expr)) return vars[expr];
        throw new Error(`'${expr}' variable එක හඳුනාගත නොහැක.`);
      }
      // simple binary math + - * / %
      const arith = expr.match(/^(.+?)\s*([+\-*/%])\s*(.+)$/);
      if (arith) {
        const l = Number(evalCppExpr(arith[1]));
        const r = Number(evalCppExpr(arith[3]));
        const op = arith[2];
        if (op === '+') return l + r;
        if (op === '-') return l - r;
        if (op === '*') return l * r;
        if (op === '/') return r === 0 ? 0 : l / r;
        if (op === '%') return l % r;
      }
      return expr;
    };

    const evalCppCond = (raw: string): boolean => {
      const cond = raw.trim();
      for (const op of ['==', '!=', '>=', '<=', '>', '<']) {
        const idx = cond.indexOf(op);
        if (idx !== -1) {
          const l = evalCppExpr(cond.slice(0, idx));
          const r = evalCppExpr(cond.slice(idx + op.length));
          if (op === '==') return l === r;
          if (op === '!=') return l !== r;
          if (op === '>=') return Number(l) >= Number(r);
          if (op === '<=') return Number(l) <= Number(r);
          if (op === '>') return Number(l) > Number(r);
          if (op === '<') return Number(l) < Number(r);
        }
      }
      return Boolean(evalCppExpr(cond));
    };

    const execStmt = (stmt: string) => {
      const s = stmt.trim();
      if (!s || s.startsWith('return ')) return;

      // cout << ...;
      if (s.startsWith('cout') || s.startsWith('std::cout')) {
        const rest = s.replace(/^(?:std::)?cout\s*/, '');
        const parts = rest.split('<<').map((p) => p.trim()).filter(Boolean);
        for (const p of parts) {
          const val = evalCppExpr(p);
          if (typeof val === 'string' && val.includes('\n')) {
            const segs = val.split('\n');
            buffer += segs[0];
            for (let k = 1; k < segs.length; k++) {
              flushLine();
              buffer += segs[k];
            }
          } else {
            buffer += String(val);
          }
        }
        return;
      }

      // typed declaration
      const declMatch = s.match(/^(?:int|double|float|string|std::string|bool|char)\s+([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (declMatch) {
        vars[declMatch[1]] = evalCppExpr(declMatch[2]);
        return;
      }

      // assignment
      const assignMatch = s.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
      if (assignMatch) {
        vars[assignMatch[1]] = evalCppExpr(assignMatch[2]);
        return;
      }

      // i++ or ++i
      const incMatch = s.match(/^([a-zA-Z_]\w*)\+\+$/);
      if (incMatch && typeof vars[incMatch[1]] === 'number') {
        vars[incMatch[1]] = Number(vars[incMatch[1]]) + 1;
        return;
      }

      throw new Error(`මේ C++ simulator එකට '${s}' පේළිය තේරුම් ගත නොහැක.`);
    };

    const execRegion = (src: string) => {
      let idx = 0;
      while (idx < src.length) {
        while (idx < src.length && /\s/.test(src[idx])) idx++;
        if (idx >= src.length) break;

        // for (...) { ... }
        const forSlice = src.slice(idx);
        const forMatch = forSlice.match(/^for\s*\(\s*([^;]+);\s*([^;]+);\s*([^)]+)\)\s*\{/);
        if (forMatch) {
          const headerLen = forMatch[0].length;
          let depth = 1;
          let end = idx + headerLen;
          while (end < src.length && depth > 0) {
            if (src[end] === '{') depth++;
            if (src[end] === '}') depth--;
            end++;
          }
          const body = src.slice(idx + headerLen, end - 1);
          execStmt(forMatch[1]);
          let guard = 0;
          while (evalCppCond(forMatch[2]) && guard < 200) {
            guard++;
            execRegion(body);
            execStmt(forMatch[3]);
          }
          idx = end;
          continue;
        }

        // if (...) { ... } else { ... }
        const ifMatch = forSlice.match(/^if\s*\(([^)]+)\)\s*\{/);
        if (ifMatch) {
          const headerLen = ifMatch[0].length;
          let depth = 1;
          let end = idx + headerLen;
          while (end < src.length && depth > 0) {
            if (src[end] === '{') depth++;
            if (src[end] === '}') depth--;
            end++;
          }
          const ifBody = src.slice(idx + headerLen, end - 1);
          let elseBody = '';
          let nextIdx = end;
          const afterIf = src.slice(end).match(/^\s*else\s*\{/);
          if (afterIf) {
            let eDepth = 1;
            let eEnd = end + afterIf[0].length;
            while (eEnd < src.length && eDepth > 0) {
              if (src[eEnd] === '{') eDepth++;
              if (src[eEnd] === '}') eDepth--;
              eEnd++;
            }
            elseBody = src.slice(end + afterIf[0].length, eEnd - 1);
            nextIdx = eEnd;
          }
          if (evalCppCond(ifMatch[1])) execRegion(ifBody);
          else if (elseBody) execRegion(elseBody);
          idx = nextIdx;
          continue;
        }

        // normal semicolon statement
        const semiIdx = src.indexOf(';', idx);
        if (semiIdx === -1) {
          const tail = src.slice(idx).trim();
          if (tail) execStmt(tail);
          break;
        }
        execStmt(src.slice(idx, semiIdx));
        idx = semiIdx + 1;
      }
    };

    execRegion(joined);
    if (buffer.length > 0) flushLine();

    return {
      outputLines,
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  } catch (err) {
    return {
      outputLines,
      error: err instanceof Error ? err.message : 'C++ code එක ධාවනය කිරීමේදී දෝෂයක් ඇති විය.',
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }
}

// =========================================================================
// Real Interactive In-Memory SQL Query Engine
// =========================================================================
export function runSqlQuery(rawQuery: string): RunResult {
  const startTime = performance.now();
  try {
    const cleaned = rawQuery
      .replace(/--.*$/gm, '')
      .trim()
      .replace(/;+\s*$/, '');

    if (!cleaned) {
      return {
        outputLines: [],
        error: 'SQL query එකක් ලියන්න (උදා: SELECT * FROM students;).',
        durationMs: 1,
      };
    }

    const match = cleaned.match(
      /^SELECT\s+(DISTINCT\s+)?([\s\S]+?)\s+FROM\s+([a-zA-Z_]\w*)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+ORDER\s+BY\s+([a-zA-Z_]\w*)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
    );

    if (!match) {
      return {
        outputLines: [],
        error: 'සහාය දක්වන format එක: SELECT columns FROM table [WHERE ...] [ORDER BY col ASC/DESC] [LIMIT n];',
        durationMs: 1,
      };
    }

    const isDistinct = Boolean(match[1]);
    const selectClause = match[2].trim();
    const tableName = match[3].toLowerCase();
    const whereClause = match[4]?.trim();
    const orderByCol = match[5]?.trim();
    const orderDir = (match[6] || 'ASC').toUpperCase();
    const limitNum = match[7] ? Number(match[7]) : null;

    const table = SQL_TABLES.find((t) => t.name.toLowerCase() === tableName);
    if (!table) {
      const available = SQL_TABLES.map((t) => t.name).join(', ');
      return {
        outputLines: [],
        error: `'${tableName}' කියන table එක නැත. තියෙන tables: ${available}`,
        durationMs: 1,
      };
    }

    let rows = [...table.rows];

    // WHERE filtering
    if (whereClause) {
      const evalSingleCond = (row: Record<string, string | number>, cond: string): boolean => {
        const likeMatch = cond.match(/^([a-zA-Z_]\w*)\s+LIKE\s+['"]([^'"]+)['"]$/i);
        if (likeMatch) {
          const val = String(row[likeMatch[1]] ?? '').toLowerCase();
          const pattern = likeMatch[2].toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*');
          return new RegExp(`^${pattern}$`).test(val);
        }
        const cmpMatch = cond.match(/^([a-zA-Z_]\w*)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
        if (!cmpMatch) throw new Error(`WHERE කොන්දේසිය හඳුනාගත නොහැක: ${cond}`);
        const col = cmpMatch[1];
        const op = cmpMatch[2];
        const rawVal = cmpMatch[3].trim();
        const right =
          (rawVal.startsWith("'") && rawVal.endsWith("'")) || (rawVal.startsWith('"') && rawVal.endsWith('"'))
            ? rawVal.slice(1, -1)
            : Number.isNaN(Number(rawVal))
              ? rawVal
              : Number(rawVal);
        const left = row[col];
        if (left === undefined) throw new Error(`'${col}' කියන column එක '${table.name}' table එකේ නැත.`);
        if (op === '=') return String(left).toLowerCase() === String(right).toLowerCase();
        if (op === '!=' || op === '<>') return String(left).toLowerCase() !== String(right).toLowerCase();
        if (op === '>') return Number(left) > Number(right);
        if (op === '<') return Number(left) < Number(right);
        if (op === '>=') return Number(left) >= Number(right);
        if (op === '<=') return Number(left) <= Number(right);
        return false;
      };

      const orGroups = whereClause.split(/\s+OR\s+/i);
      rows = rows.filter((row) =>
        orGroups.some((orPart) =>
          orPart
            .split(/\s+AND\s+/i)
            .every((andPart) => evalSingleCond(row, andPart.trim()))
        )
      );
    }

    // Aggregate check (COUNT, AVG, SUM, MAX, MIN)
    const selectItems = splitTopLevel(selectClause, ',');
    const isAggregate = selectItems.some((item) => /^(COUNT|AVG|SUM|MAX|MIN)\s*\(/i.test(item));

    if (isAggregate) {
      const outCols: string[] = [];
      const outRow: Array<string | number | null> = [];
      for (const item of selectItems) {
        const aggMatch = item.match(/^(COUNT|AVG|SUM|MAX|MIN)\s*\(\s*(\*|[a-zA-Z_]\w*)\s*\)(?:\s+AS\s+([a-zA-Z_]\w*))?$/i);
        if (!aggMatch) throw new Error(`Aggregate expression එක වැරදියි: ${item}`);
        const fn = aggMatch[1].toUpperCase();
        const col = aggMatch[2];
        const alias = aggMatch[3] || `${fn}(${col})`;
        outCols.push(alias);
        if (fn === 'COUNT') {
          outRow.push(rows.length);
        } else {
          const nums = rows.map((r) => Number(r[col])).filter((n) => Number.isFinite(n));
          if (nums.length === 0) outRow.push(null);
          else if (fn === 'SUM') outRow.push(nums.reduce((a, b) => a + b, 0));
          else if (fn === 'AVG') outRow.push(Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100);
          else if (fn === 'MAX') outRow.push(Math.max(...nums));
          else if (fn === 'MIN') outRow.push(Math.min(...nums));
        }
      }
      const sqlResult: SqlQueryResult = { columns: outCols, rows: [outRow], rowCount: 1 };
      return {
        outputLines: [`පේළි 1 ක් ආපසු ලැබුණි.`],
        sqlResult,
        durationMs: Math.max(1, Math.round(performance.now() - startTime)),
      };
    }

    // ORDER BY
    if (orderByCol) {
      if (!table.columns.includes(orderByCol)) {
        throw new Error(`ORDER BY හි '${orderByCol}' column එක '${table.name}' table එකේ නැත.`);
      }
      rows.sort((a, b) => {
        const va = a[orderByCol];
        const vb = b[orderByCol];
        const cmp =
          typeof va === 'number' && typeof vb === 'number'
            ? va - vb
            : String(va).localeCompare(String(vb));
        return orderDir === 'DESC' ? -cmp : cmp;
      });
    }

    // Projection
    let columns: string[] = [];
    const columnAccessors: Array<(row: Record<string, string | number>) => string | number | null> = [];
    for (const item of selectItems) {
      if (item === '*') {
        for (const col of table.columns) {
          columns.push(col);
          columnAccessors.push((r) => r[col] ?? null);
        }
      } else {
        const colMatch = item.match(/^([a-zA-Z_]\w*)(?:\s+AS\s+([a-zA-Z_]\w*))?$/i);
        if (!colMatch) throw new Error(`Column එක හඳුනාගත නොහැක: ${item}`);
        const colName = colMatch[1];
        if (!table.columns.includes(colName)) {
          throw new Error(`'${colName}' කියන column එක '${table.name}' table එකේ නැත.`);
        }
        columns.push(colMatch[2] || colName);
        columnAccessors.push((r) => r[colName] ?? null);
      }
    }

    let resultRows = rows.map((r) => columnAccessors.map((fn) => fn(r)));

    if (isDistinct) {
      const seen = new Set<string>();
      resultRows = resultRows.filter((row) => {
        const key = JSON.stringify(row);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    if (limitNum !== null) {
      resultRows = resultRows.slice(0, limitNum);
    }

    return {
      outputLines: [`පේළි ${resultRows.length} ක් සොයා ගන්නා ලදී.`],
      sqlResult: { columns, rows: resultRows, rowCount: resultRows.length },
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  } catch (err) {
    return {
      outputLines: [],
      error: err instanceof Error ? err.message : 'SQL query එකෙහි දෝෂයක් ඇත.',
      durationMs: Math.max(1, Math.round(performance.now() - startTime)),
    };
  }
}

// Build isolated sandbox iframe HTML for JavaScript execution (no DOM/storage access)
export function buildJsSandboxSrcDoc(userCode: string, runId: string): string {
  const escapedCode = JSON.stringify(userCode);
  const escapedId = JSON.stringify(runId);
  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
  (function() {
    var runId = ${escapedId};
    var logs = [];
    function format(val) {
      if (val === undefined) return "undefined";
      if (val === null) return "null";
      if (typeof val === "object") {
        try { return JSON.stringify(val); } catch (e) { return String(val); }
      }
      return String(val);
    }
    var customConsole = {
      log: function() { logs.push(Array.prototype.slice.call(arguments).map(format).join(" ")); },
      info: function() { logs.push(Array.prototype.slice.call(arguments).map(format).join(" ")); },
      warn: function() { logs.push("[Warning] " + Array.prototype.slice.call(arguments).map(format).join(" ")); },
      error: function() { logs.push("[Error] " + Array.prototype.slice.call(arguments).map(format).join(" ")); }
    };
    var start = performance.now();
    try {
      var fn = new Function("console", ${escapedCode});
      fn(customConsole);
      parent.postMessage({ type: "codesinhalen-js-result", runId: runId, outputLines: logs, durationMs: Math.max(1, Math.round(performance.now() - start)) }, "*");
    } catch (err) {
      parent.postMessage({ type: "codesinhalen-js-result", runId: runId, outputLines: logs, error: err && err.message ? err.message : String(err), durationMs: Math.max(1, Math.round(performance.now() - start)) }, "*");
    }
  })();
</script>
</body>
</html>`;
}
