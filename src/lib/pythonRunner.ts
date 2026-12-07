// Self-contained in-browser Python subset interpreter with execution tracing,
// test-case harness, and friendly error explanations.

export type PyTraceStep = {
  line: number;
  locals: Record<string, string>;
  changed: string[];
  output: string[];
};

export type PyRunResult = {
  ok: boolean;
  output: string[];
  error?: string;
  errorLine?: number;
  errorType?: string;
  explanation?: string;
  trace: PyTraceStep[];
  globals: Record<string, unknown>;
};

export type PyTestCase = {
  label: string;
  code: string;
  expectedOutput?: string;
  check?: (res: PyRunResult) => boolean;
};

class PyError extends Error {
  line: number;
  pyType: string;
  constructor(pyType: string, message: string, line: number) {
    super(`${pyType}: ${message}`);
    this.pyType = pyType;
    this.line = line;
  }
}

class ReturnSignal {
  value: unknown;
  constructor(value: unknown) {
    this.value = value;
  }
}
class BreakSignal {}
class ContinueSignal {}

type PyFn = {
  __pyFn: true;
  name: string;
  params: { name: string; defaultExpr?: string }[];
  body: Stmt[];
  closure: Env;
};

type Env = Record<string, unknown>;

type Stmt =
  | { kind: "assign"; line: number; target: string; op: string; expr: string }
  | { kind: "expr"; line: number; expr: string }
  | { kind: "return"; line: number; expr: string }
  | { kind: "break"; line: number }
  | { kind: "continue"; line: number }
  | { kind: "pass"; line: number }
  | { kind: "if"; line: number; branches: { cond: string | null; body: Stmt[] }[] }
  | { kind: "for"; line: number; target: string; iterExpr: string; body: Stmt[] }
  | { kind: "while"; line: number; cond: string; body: Stmt[] }
  | { kind: "def"; line: number; name: string; params: { name: string; defaultExpr?: string }[]; body: Stmt[] };

function isPyFn(v: unknown): v is PyFn {
  return typeof v === "object" && v !== null && "__pyFn" in v;
}

export function pyRepr(v: unknown, insideContainer = false): string {
  if (v === null || v === undefined) return "None";
  if (typeof v === "boolean") return v ? "True" : "False";
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(v);
  if (typeof v === "string") return insideContainer ? `'${v}'` : v;
  if (Array.isArray(v)) return `[${v.map((x) => pyRepr(x, true)).join(", ")}]`;
  if (isPyFn(v)) return `<function ${v.name}>`;
  if (typeof v === "object") {
    const entries = Object.entries(v as Record<string, unknown>).map(
      ([k, val]) => `'${k}': ${pyRepr(val, true)}`
    );
    return `{${entries.join(", ")}}`;
  }
  return String(v);
}

function pyTruth(v: unknown): boolean {
  if (v === null || v === undefined || v === false) return false;
  if (typeof v === "number") return v !== 0;
  if (typeof v === "string") return v.length > 0;
  if (Array.isArray(v)) return v.length > 0;
  if (typeof v === "object") return Object.keys(v).length > 0;
  return Boolean(v);
}

function pyEquals(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => pyEquals(x, b[i]));
  }
  return a === b;
}

function stripComment(line: string): string {
  let quote: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) {
      if (ch === "\\" && i + 1 < line.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
    } else {
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === "#") return line.slice(0, i);
    }
  }
  return line;
}

type RawLine = { line: number; indent: number; text: string };

function tokenizeLines(code: string): RawLine[] {
  const raw = code.replace(/\r\n/g, "\n").split("\n");
  const out: RawLine[] = [];
  for (let i = 0; i < raw.length; i++) {
    const noTab = raw[i].replace(/\t/g, "    ");
    const stripped = stripComment(noTab);
    if (!stripped.trim()) continue;
    const indent = stripped.length - stripped.trimStart().length;
    out.push({ line: i + 1, indent, text: stripped.trim() });
  }
  return out;
}

function splitTopLevel(str: string, sep: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      if (ch === "\\" && i + 1 < str.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "(" || ch === "[" || ch === "{") {
      depth++;
    } else if (ch === ")" || ch === "]" || ch === "}") {
      depth = Math.max(0, depth - 1);
    } else if (depth === 0 && str.slice(i, i + sep.length) === sep) {
      parts.push(str.slice(start, i).trim());
      start = i + sep.length;
      i += sep.length - 1;
    }
  }
  parts.push(str.slice(start).trim());
  return parts;
}

function parseBlock(lines: RawLine[], pos: { i: number }, baseIndent: number): Stmt[] {
  const stmts: Stmt[] = [];
  while (pos.i < lines.length) {
    const cur = lines[pos.i];
    if (cur.indent < baseIndent) break;
    if (cur.indent > baseIndent) {
      throw new PyError("IndentationError", "unexpected indent", cur.line);
    }

    const { line, text } = cur;

    if (text.startsWith("elif ") || text === "else:" || text.startsWith("else ")) {
      break;
    }

    if (text.startsWith("if ")) {
      if (!text.endsWith(":")) throw new PyError("SyntaxError", "expected ':' after if condition", line);
      const branches: { cond: string | null; body: Stmt[] }[] = [];
      const cond = text.slice(3, -1).trim();
      pos.i++;
      if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
        throw new PyError("IndentationError", "expected an indented block after 'if' statement", line + 1);
      }
      const childIndent = lines[pos.i].indent;
      branches.push({ cond, body: parseBlock(lines, pos, childIndent) });

      while (pos.i < lines.length && lines[pos.i].indent === baseIndent) {
        const nextText = lines[pos.i].text;
        const nextLine = lines[pos.i].line;
        if (nextText.startsWith("elif ")) {
          if (!nextText.endsWith(":")) throw new PyError("SyntaxError", "expected ':' after elif condition", nextLine);
          const econd = nextText.slice(5, -1).trim();
          pos.i++;
          if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
            throw new PyError("IndentationError", "expected an indented block after 'elif' statement", nextLine + 1);
          }
          branches.push({ cond: econd, body: parseBlock(lines, pos, lines[pos.i].indent) });
        } else if (nextText === "else:" || nextText.startsWith("else")) {
          if (nextText !== "else:") throw new PyError("SyntaxError", "expected ':' after else", nextLine);
          pos.i++;
          if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
            throw new PyError("IndentationError", "expected an indented block after 'else' statement", nextLine + 1);
          }
          branches.push({ cond: null, body: parseBlock(lines, pos, lines[pos.i].indent) });
          break;
        } else {
          break;
        }
      }
      stmts.push({ kind: "if", line, branches });
      continue;
    }

    if (text.startsWith("for ")) {
      if (!text.endsWith(":")) throw new PyError("SyntaxError", "expected ':' after for statement", line);
      const inner = text.slice(4, -1).trim();
      const m = inner.match(/^([A-Za-z_]\w*)\s+in\s+(.+)$/);
      if (!m) throw new PyError("SyntaxError", "invalid for loop syntax", line);
      pos.i++;
      if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
        throw new PyError("IndentationError", "expected an indented block after 'for' statement", line + 1);
      }
      const body = parseBlock(lines, pos, lines[pos.i].indent);
      stmts.push({ kind: "for", line, target: m[1], iterExpr: m[2].trim(), body });
      continue;
    }

    if (text.startsWith("while ")) {
      if (!text.endsWith(":")) throw new PyError("SyntaxError", "expected ':' after while condition", line);
      const cond = text.slice(6, -1).trim();
      pos.i++;
      if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
        throw new PyError("IndentationError", "expected an indented block after 'while' statement", line + 1);
      }
      const body = parseBlock(lines, pos, lines[pos.i].indent);
      stmts.push({ kind: "while", line, cond, body });
      continue;
    }

    if (text.startsWith("def ")) {
      if (!text.endsWith(":")) throw new PyError("SyntaxError", "expected ':' after function header", line);
      const m = text.slice(4, -1).trim().match(/^([A-Za-z_]\w*)\s*\((.*)\)$/);
      if (!m) throw new PyError("SyntaxError", "invalid function definition", line);
      const rawParams = m[2].trim() ? splitTopLevel(m[2], ",") : [];
      const params = rawParams.map((p) => {
        const eq = p.indexOf("=");
        if (eq === -1) return { name: p.trim() };
        return { name: p.slice(0, eq).trim(), defaultExpr: p.slice(eq + 1).trim() };
      });
      pos.i++;
      if (pos.i >= lines.length || lines[pos.i].indent <= baseIndent) {
        throw new PyError("IndentationError", "expected an indented block after function definition", line + 1);
      }
      const body = parseBlock(lines, pos, lines[pos.i].indent);
      stmts.push({ kind: "def", line, name: m[1], params, body });
      continue;
    }

    pos.i++;
    if (text === "pass") {
      stmts.push({ kind: "pass", line });
    } else if (text === "break") {
      stmts.push({ kind: "break", line });
    } else if (text === "continue") {
      stmts.push({ kind: "continue", line });
    } else if (text === "return" || text.startsWith("return ")) {
      stmts.push({ kind: "return", line, expr: text.slice(6).trim() });
    } else {
      const assignMatch = findTopLevelAssignment(text);
      if (assignMatch) {
        stmts.push({ kind: "assign", line, target: assignMatch.target, op: assignMatch.op, expr: assignMatch.expr });
      } else {
        stmts.push({ kind: "expr", line, expr: text });
      }
    }
  }
  return stmts;
}

function findTopLevelAssignment(text: string): { target: string; op: string; expr: string } | null {
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\" && i + 1 < text.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth = Math.max(0, depth - 1);
    else if (depth === 0) {
      for (const op of ["+=", "-=", "*=", "/=", "="]) {
        if (text.startsWith(op, i)) {
          if (op === "=") {
            const prev = text[i - 1];
            const next = text[i + 1];
            if (prev === "=" || prev === "!" || prev === "<" || prev === ">" || next === "=") continue;
          }
          const target = text.slice(0, i).trim();
          const expr = text.slice(i + op.length).trim();
          if (target && expr) return { target, op, expr };
        }
      }
    }
  }
  return null;
}

// --- Expression tokenizer & recursive-descent evaluator ---
type Tok = { t: "num" | "str" | "fstr" | "id" | "op" | "punc"; v: string };

function tokenizeExpr(expr: string, line: number): Tok[] {
  const toks: Tok[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if ((ch === "f" || ch === "F") && (expr[i + 1] === '"' || expr[i + 1] === "'")) {
      const q = expr[i + 1];
      let j = i + 2;
      let val = "";
      while (j < expr.length && expr[j] !== q) {
        if (expr[j] === "\\" && j + 1 < expr.length) {
          val += expr[j + 1] === "n" ? "\n" : expr[j + 1];
          j += 2;
        } else {
          val += expr[j++];
        }
      }
      if (j >= expr.length) throw new PyError("SyntaxError", "unterminated f-string literal", line);
      toks.push({ t: "fstr", v: val });
      i = j + 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      let val = "";
      while (j < expr.length && expr[j] !== ch) {
        if (expr[j] === "\\" && j + 1 < expr.length) {
          val += expr[j + 1] === "n" ? "\n" : expr[j + 1];
          j += 2;
        } else {
          val += expr[j++];
        }
      }
      if (j >= expr.length) throw new PyError("SyntaxError", "unterminated string literal", line);
      toks.push({ t: "str", v: val });
      i = j + 1;
      continue;
    }
    if (/\d/.test(ch) || (ch === "." && /\d/.test(expr[i + 1] || ""))) {
      let j = i;
      while (j < expr.length && /[\d.]/.test(expr[j])) j++;
      toks.push({ t: "num", v: expr.slice(i, j) });
      i = j;
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < expr.length && /[A-Za-z0-9_]/.test(expr[j])) j++;
      const word = expr.slice(i, j);
      if (word === "and" || word === "or" || word === "not" || word === "in" || word === "if" || word === "else") {
        toks.push({ t: "op", v: word });
      } else {
        toks.push({ t: "id", v: word });
      }
      i = j;
      continue;
    }
    const two = expr.slice(i, i + 2);
    if (["==", "!=", "<=", ">=", "//", "**"].includes(two)) {
      toks.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    if ("+-*/%<>".includes(ch)) {
      toks.push({ t: "op", v: ch });
      i++;
      continue;
    }
    if ("()[]{},:.".includes(ch)) {
      toks.push({ t: "punc", v: ch });
      i++;
      continue;
    }
    throw new PyError("SyntaxError", `unexpected character '${ch}'`, line);
  }
  return toks;
}

export function runPython(
  code: string,
  extraBuiltins: Record<string, (...args: unknown[]) => unknown> = {}
): PyRunResult {
  const output: string[] = [];
  const trace: PyTraceStep[] = [];
  const globals: Env = {};
  let steps = 0;
  const MAX_STEPS = 5000;

  const builtins: Record<string, (...args: unknown[]) => unknown> = {
    print: (...args: unknown[]) => {
      output.push(args.map((a) => pyRepr(a, false)).join(" "));
      return null;
    },
    len: (x: unknown) => {
      if (typeof x === "string" || Array.isArray(x)) return x.length;
      if (x && typeof x === "object") return Object.keys(x).length;
      throw new Error("object has no len()");
    },
    range: (...args: unknown[]) => {
      const nums = args.map((a) => Number(a));
      let start = 0;
      let stop = 0;
      let step = 1;
      if (nums.length === 1) stop = nums[0];
      else if (nums.length === 2) [start, stop] = nums;
      else if (nums.length === 3) [start, stop, step] = nums;
      else throw new Error("range expected 1 to 3 arguments");
      if (step === 0) throw new Error("range() arg 3 must not be zero");
      const res: number[] = [];
      for (let k = start; step > 0 ? k < stop : k > stop; k += step) {
        res.push(k);
        if (res.length > 2000) break;
      }
      return res;
    },
    int: (x: unknown) => {
      const n = Number(x);
      if (Number.isNaN(n)) throw new Error(`invalid literal for int(): '${x}'`);
      return Math.trunc(n);
    },
    float: (x: unknown) => {
      const n = Number(x);
      if (Number.isNaN(n)) throw new Error(`could not convert string to float: '${x}'`);
      return n;
    },
    str: (x: unknown) => pyRepr(x, false),
    bool: (x: unknown) => pyTruth(x),
    abs: (x: unknown) => Math.abs(Number(x)),
    round: (x: unknown, n = 0) => {
      const factor = Math.pow(10, Number(n));
      return Math.round(Number(x) * factor) / factor;
    },
    sum: (xs: unknown) => {
      if (!Array.isArray(xs)) throw new Error("sum() expects a list");
      return xs.reduce((acc: number, v) => acc + Number(v), 0);
    },
    min: (...args: unknown[]) => {
      const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      return Math.min(...arr.map(Number));
    },
    max: (...args: unknown[]) => {
      const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
      return Math.max(...arr.map(Number));
    },
    enumerate: (xs: unknown) => {
      if (!Array.isArray(xs)) throw new Error("enumerate() expects a list");
      return xs.map((v, i) => [i, v]);
    },
    list: (xs: unknown) => (typeof xs === "string" ? xs.split("") : Array.isArray(xs) ? [...xs] : []),
    any: (xs: unknown) => Array.isArray(xs) && xs.some(pyTruth),
    all: (xs: unknown) => Array.isArray(xs) && xs.every(pyTruth),
    type: (x: unknown) => {
      if (x === null || x === undefined) return "<class 'NoneType'>";
      if (typeof x === "boolean") return "<class 'bool'>";
      if (typeof x === "number") return Number.isInteger(x) ? "<class 'int'>" : "<class 'float'>";
      if (typeof x === "string") return "<class 'str'>";
      if (Array.isArray(x)) return "<class 'list'>";
      return "<class 'dict'>";
    },
    ...extraBuiltins,
  };

  let prevSnap: Record<string, string> = {};
  function snapEnv(env: Env, line: number) {
    const locals: Record<string, string> = {};
    const changed: string[] = [];
    for (const [k, v] of Object.entries(env)) {
      if (isPyFn(v)) continue;
      const rep = pyRepr(v, true);
      locals[k] = rep;
      if (prevSnap[k] !== rep) changed.push(k);
    }
    prevSnap = locals;
    trace.push({ line, locals, changed, output: [...output] });
  }

  function lookup(name: string, env: Env, line: number): unknown {
    if (name in env) return env[name];
    if (name in globals) return globals[name];
    if (name in builtins) return builtins[name];
    if (name === "True") return true;
    if (name === "False") return false;
    if (name === "None") return null;
    throw new PyError("NameError", `name '${name}' is not defined`, line);
  }

  function callFn(fn: unknown, args: unknown[], env: Env, line: number): unknown {
    if (typeof fn === "function") {
      try {
        return fn(...args);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        throw new PyError("TypeError", msg, line);
      }
    }
    if (isPyFn(fn)) {
      const localEnv: Env = { ...fn.closure };
      for (let i = 0; i < fn.params.length; i++) {
        const p = fn.params[i];
        if (i < args.length) {
          localEnv[p.name] = args[i];
        } else if (p.defaultExpr !== undefined) {
          localEnv[p.name] = evalExpr(p.defaultExpr, env, line);
        } else {
          throw new PyError("TypeError", `${fn.name}() missing required argument: '${p.name}'`, line);
        }
      }
      try {
        execBlock(fn.body, localEnv);
      } catch (sig) {
        if (sig instanceof ReturnSignal) return sig.value;
        throw sig;
      }
      return null;
    }
    throw new PyError("TypeError", `'${typeof fn}' object is not callable`, line);
  }

  function evalExpr(exprStr: string, env: Env, line: number): unknown {
    const toks = tokenizeExpr(exprStr, line);
    if (toks.length === 0) throw new PyError("SyntaxError", "invalid syntax", line);
    let idx = 0;
    const peek = () => toks[idx];
    const next = () => toks[idx++];
    const match = (t: Tok["t"], v?: string) => {
      const cur = peek();
      if (cur && cur.t === t && (v === undefined || cur.v === v)) {
        idx++;
        return true;
      }
      return false;
    };

    function parseTernary(): unknown {
      const val = parseOr();
      if (match("op", "if")) {
        const cond = parseOr();
        if (!match("op", "else")) throw new PyError("SyntaxError", "expected 'else' in conditional expression", line);
        const alt = parseTernary();
        return pyTruth(cond) ? val : alt;
      }
      return val;
    }
    function parseOr(): unknown {
      let left = parseAnd();
      while (match("op", "or")) {
        const right = parseAnd();
        left = pyTruth(left) ? left : right;
      }
      return left;
    }
    function parseAnd(): unknown {
      let left = parseNot();
      while (match("op", "and")) {
        const right = parseNot();
        left = pyTruth(left) ? right : left;
      }
      return left;
    }
    function parseNot(): unknown {
      if (match("op", "not")) return !pyTruth(parseNot());
      return parseCmp();
    }
    function parseCmp(): unknown {
      let left = parseAdd();
      const cmpOps = ["==", "!=", "<", "<=", ">", ">=", "in"];
      while (peek() && ((peek().t === "op" && cmpOps.includes(peek().v)) || (peek().t === "op" && peek().v === "not" && toks[idx + 1]?.v === "in"))) {
        if (peek().v === "not") {
          idx += 2;
          const right = parseAdd();
          const inside = Array.isArray(right) ? right.some((x) => pyEquals(x, left)) : typeof right === "string" ? right.includes(String(left)) : false;
          left = !inside;
          continue;
        }
        const op = next().v;
        const right = parseAdd();
        if (op === "==") left = pyEquals(left, right);
        else if (op === "!=") left = !pyEquals(left, right);
        else if (op === "<") left = Number(left) < Number(right);
        else if (op === "<=") left = Number(left) <= Number(right);
        else if (op === ">") left = Number(left) > Number(right);
        else if (op === ">=") left = Number(left) >= Number(right);
        else if (op === "in") {
          if (Array.isArray(right)) left = right.some((x) => pyEquals(x, left));
          else if (typeof right === "string") left = right.includes(String(left));
          else if (right && typeof right === "object") left = String(left) in right;
          else throw new PyError("TypeError", "argument is not iterable", line);
        }
      }
      return left;
    }
    function parseAdd(): unknown {
      let left = parseMul();
      while (peek()?.t === "op" && (peek().v === "+" || peek().v === "-")) {
        const op = next().v;
        const right = parseMul();
        if (op === "+") {
          if (typeof left === "string" && typeof right === "string") left = left + right;
          else if (Array.isArray(left) && Array.isArray(right)) left = [...left, ...right];
          else if (typeof left === "number" && typeof right === "number") left = left + right;
          else throw new PyError("TypeError", `can only concatenate ${typeof left} (not "${typeof right}")`, line);
        } else {
          if (typeof left !== "number" || typeof right !== "number") {
            throw new PyError("TypeError", `unsupported operand type(s) for -: '${typeof left}' and '${typeof right}'`, line);
          }
          left = left - right;
        }
      }
      return left;
    }
    function parseMul(): unknown {
      let left = parseUnary();
      while (peek()?.t === "op" && ["*", "/", "//", "%"].includes(peek().v)) {
        const op = next().v;
        const right = parseUnary();
        if (op === "*") {
          if (typeof left === "string" && typeof right === "number") left = left.repeat(Math.max(0, right));
          else if (Array.isArray(left) && typeof right === "number") {
            const arr: unknown[] = [];
            for (let k = 0; k < right; k++) arr.push(...left);
            left = arr;
          } else left = Number(left) * Number(right);
        } else {
          const r = Number(right);
          if (r === 0) throw new PyError("ZeroDivisionError", "division by zero", line);
          if (op === "/") left = Number(left) / r;
          else if (op === "//") left = Math.floor(Number(left) / r);
          else left = ((Number(left) % r) + r) % r;
        }
      }
      return left;
    }
    function parseUnary(): unknown {
      if (match("op", "-")) return -Number(parseUnary());
      if (match("op", "+")) return +Number(parseUnary());
      return parsePow();
    }
    function parsePow(): unknown {
      const left = parsePostfix();
      if (match("op", "**")) return Math.pow(Number(left), Number(parseUnary()));
      return left;
    }
    function parsePostfix(): unknown {
      let val = parsePrimary();
      while (peek()) {
        if (match("punc", "(")) {
          const args: unknown[] = [];
          if (!match("punc", ")")) {
            do {
              args.push(parseTernary());
            } while (match("punc", ","));
            if (!match("punc", ")")) throw new PyError("SyntaxError", "expected ')'", line);
          }
          val = callFn(val, args, env, line);
        } else if (match("punc", "[")) {
          const first = match("punc", ":") ? null : parseTernary();
          if (first === null || match("punc", ":")) {
            const second = peek()?.t === "punc" && peek().v === "]" ? null : parseTernary();
            if (!match("punc", "]")) throw new PyError("SyntaxError", "expected ']'", line);
            if (typeof val === "string" || Array.isArray(val)) {
              const s = first === null ? 0 : Number(first) < 0 ? val.length + Number(first) : Number(first);
              const e = second === null ? val.length : Number(second) < 0 ? val.length + Number(second) : Number(second);
              val = val.slice(s, e);
            } else {
              throw new PyError("TypeError", "object is not subscriptable", line);
            }
          } else {
            if (!match("punc", "]")) throw new PyError("SyntaxError", "expected ']'", line);
            if (Array.isArray(val) || typeof val === "string") {
              const i = Number(first);
              const pos = i < 0 ? val.length + i : i;
              if (pos < 0 || pos >= val.length) throw new PyError("IndexError", "index out of range", line);
              val = val[pos];
            } else if (val && typeof val === "object") {
              val = (val as Record<string, unknown>)[String(first)];
            } else {
              throw new PyError("TypeError", "object is not subscriptable", line);
            }
          }
        } else if (match("punc", ".")) {
          const attrTok = next();
          if (!attrTok || attrTok.t !== "id") throw new PyError("SyntaxError", "expected attribute name", line);
          val = bindMethod(val, attrTok.v, line);
        } else {
          break;
        }
      }
      return val;
    }
    function parsePrimary(): unknown {
      const tok = next();
      if (!tok) throw new PyError("SyntaxError", "unexpected end of expression", line);
      if (tok.t === "num") return tok.v.includes(".") ? parseFloat(tok.v) : parseInt(tok.v, 10);
      if (tok.t === "str") return tok.v;
      if (tok.t === "fstr") {
        return tok.v.replace(/\{([^}]+)\}/g, (_, inner) => pyRepr(evalExpr(inner, env, line), false));
      }
      if (tok.t === "id") return lookup(tok.v, env, line);
      if (tok.t === "punc" && tok.v === "(") {
        const v = parseTernary();
        if (!match("punc", ")")) throw new PyError("SyntaxError", "expected ')'", line);
        return v;
      }
      if (tok.t === "punc" && tok.v === "[") {
        const items: unknown[] = [];
        if (!match("punc", "]")) {
          do {
            if (peek()?.t === "punc" && peek().v === "]") break;
            items.push(parseTernary());
          } while (match("punc", ","));
          if (!match("punc", "]")) throw new PyError("SyntaxError", "expected ']'", line);
        }
        return items;
      }
      if (tok.t === "punc" && tok.v === "{") {
        const obj: Record<string, unknown> = {};
        if (!match("punc", "}")) {
          do {
            if (peek()?.t === "punc" && peek().v === "}") break;
            const k = parseTernary();
            if (!match("punc", ":")) throw new PyError("SyntaxError", "expected ':' in dict", line);
            obj[String(k)] = parseTernary();
          } while (match("punc", ","));
          if (!match("punc", "}")) throw new PyError("SyntaxError", "expected '}'", line);
        }
        return obj;
      }
      throw new PyError("SyntaxError", `unexpected token '${tok.v}'`, line);
    }

    const result = parseTernary();
    if (idx < toks.length) {
      throw new PyError("SyntaxError", `unexpected token '${toks[idx].v}'`, line);
    }
    return result;
  }

  function bindMethod(obj: unknown, name: string, line: number): (...args: unknown[]) => unknown {
    if (Array.isArray(obj)) {
      if (name === "append") return (x: unknown) => { obj.push(x); return null; };
      if (name === "insert") return (i: unknown, x: unknown) => { obj.splice(Number(i), 0, x); return null; };
      if (name === "pop") return (i?: unknown) => i === undefined ? obj.pop() : obj.splice(Number(i), 1)[0];
      if (name === "sort") return () => { obj.sort((a, b) => Number(a) - Number(b)); return null; };
      if (name === "count") return (x: unknown) => obj.filter((v) => pyEquals(v, x)).length;
    }
    if (typeof obj === "string") {
      if (name === "lower") return () => obj.toLowerCase();
      if (name === "upper") return () => obj.toUpperCase();
      if (name === "strip") return () => obj.trim();
      if (name === "isdigit") return () => /^\d+$/.test(obj);
      if (name === "isalpha") return () => /^[A-Za-z]+$/.test(obj);
      if (name === "split") return (sep?: unknown) => sep === undefined ? obj.trim().split(/\s+/) : obj.split(String(sep));
      if (name === "join") return (arr: unknown) => Array.isArray(arr) ? arr.map((x) => pyRepr(x, false)).join(obj) : "";
      if (name === "replace") return (a: unknown, b: unknown) => obj.split(String(a)).join(String(b));
    }
    if (obj && typeof obj === "object" && !Array.isArray(obj) && !isPyFn(obj)) {
      const rec = obj as Record<string, unknown>;
      if (name === "get") return (k: unknown, def: unknown = null) => (String(k) in rec ? rec[String(k)] : def);
      if (name === "keys") return () => Object.keys(rec);
      if (name === "values") return () => Object.values(rec);
      if (name === "items") return () => Object.entries(rec);
      if (name === "pop") return (k: unknown, def?: unknown) => {
        const key = String(k);
        if (key in rec) { const val = rec[key]; delete rec[key]; return val; }
        if (def !== undefined) return def;
        throw new PyError("KeyError", `'${key}'`, line);
      };
    }
    throw new PyError("AttributeError", `object has no attribute '${name}'`, line);
  }

  function execBlock(stmts: Stmt[], env: Env) {
    for (const st of stmts) {
      steps++;
      if (steps > MAX_STEPS) {
        throw new PyError("RuntimeError", "execution limit exceeded (possible infinite loop)", st.line);
      }
      if (st.kind === "pass") {
        snapEnv(env, st.line);
      } else if (st.kind === "break") {
        throw new BreakSignal();
      } else if (st.kind === "continue") {
        throw new ContinueSignal();
      } else if (st.kind === "return") {
        const val = st.expr ? evalExpr(st.expr, env, st.line) : null;
        snapEnv(env, st.line);
        throw new ReturnSignal(val);
      } else if (st.kind === "expr") {
        evalExpr(st.expr, env, st.line);
        snapEnv(env, st.line);
      } else if (st.kind === "assign") {
        const rhs = evalExpr(st.expr, env, st.line);
        const idxM = st.target.match(/^([A-Za-z_]\w*)\[(.+)\]$/);
        if (idxM) {
          const container = lookup(idxM[1], env, st.line);
          const key = evalExpr(idxM[2], env, st.line);
          if (Array.isArray(container)) {
            const k = Number(key);
            container[k < 0 ? container.length + k : k] = rhs;
          } else if (container && typeof container === "object") {
            (container as Record<string, unknown>)[String(key)] = rhs;
          }
        } else {
          if (st.op === "=") {
            env[st.target] = rhs;
          } else {
            const cur = lookup(st.target, env, st.line);
            if (st.op === "+=") {
              if (typeof cur === "string" && typeof rhs === "string") env[st.target] = cur + rhs;
              else if (typeof cur === "number" && typeof rhs === "number") env[st.target] = cur + rhs;
              else throw new PyError("TypeError", `unsupported operand type(s) for +=`, st.line);
            } else if (st.op === "-=") env[st.target] = Number(cur) - Number(rhs);
            else if (st.op === "*=") env[st.target] = Number(cur) * Number(rhs);
            else if (st.op === "/=") env[st.target] = Number(cur) / Number(rhs);
          }
        }
        snapEnv(env, st.line);
      } else if (st.kind === "def") {
        const fn: PyFn = { __pyFn: true, name: st.name, params: st.params, body: st.body, closure: env };
        env[st.name] = fn;
        snapEnv(env, st.line);
      } else if (st.kind === "if") {
        snapEnv(env, st.line);
        for (const br of st.branches) {
          if (br.cond === null || pyTruth(evalExpr(br.cond, env, st.line))) {
            execBlock(br.body, env);
            break;
          }
        }
      } else if (st.kind === "for") {
        const iter = evalExpr(st.iterExpr, env, st.line);
        const arr =
          typeof iter === "string"
            ? iter.split("")
            : Array.isArray(iter)
            ? iter
            : iter && typeof iter === "object" && !isPyFn(iter)
            ? Object.keys(iter as Record<string, unknown>)
            : null;
        if (!arr) throw new PyError("TypeError", "object is not iterable", st.line);
        for (const item of arr) {
          steps++;
          if (steps > MAX_STEPS) throw new PyError("RuntimeError", "execution limit exceeded", st.line);
          env[st.target] = item;
          snapEnv(env, st.line);
          try {
            execBlock(st.body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
      } else if (st.kind === "while") {
        while (pyTruth(evalExpr(st.cond, env, st.line))) {
          steps++;
          if (steps > MAX_STEPS) throw new PyError("RuntimeError", "execution limit exceeded (infinite loop?)", st.line);
          snapEnv(env, st.line);
          try {
            execBlock(st.body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
      }
    }
  }

  try {
    const rawLines = tokenizeLines(code);
    const ast = parseBlock(rawLines, { i: 0 }, 0);
    execBlock(ast, globals);
    return { ok: true, output, trace, globals };
  } catch (err) {
    if (err instanceof PyError) {
      return {
        ok: false,
        output,
        error: `Baris ${err.line}: ${err.message}`,
        errorLine: err.line,
        errorType: err.pyType,
        explanation: explainError(err.pyType, err.message),
        trace,
        globals,
      };
    }
    const msg = err instanceof Error ? err.message : String(err);
    return { ok: false, output, error: msg, trace, globals };
  }
}

export function explainError(pyType: string, message: string): string {
  if (pyType === "IndentationError") {
    return "Python mengelompokkan blok seperti if, for, dan def menggunakan spasi yang konsisten (biasanya 4 spasi), bukan kurung kurawal.";
  }
  if (pyType === "SyntaxError" && message.includes("':'")) {
    return "Di Python, pernyataan pembuka blok (if, elif, else, for, while, def) wajib diakhiri titik dua (:).";
  }
  if (pyType === "TypeError") {
    return "Kamu mencampur tipe data yang tidak cocok—misalnya menjumlahkan int dan str. Ubah dulu dengan int() atau str().";
  }
  if (pyType === "NameError") {
    return "Python tidak menemukan nama variabel atau fungsi itu. Cek ejaan atau pastikan sudah diisi sebelum dipakai.";
  }
  if (pyType === "IndexError") {
    return "Ingat, index list di Python mulai dari 0, jadi list berisi 3 item hanya punya index 0, 1, dan 2.";
  }
  if (pyType === "ZeroDivisionError") {
    return "Pembagian atau modulo dengan 0 tidak terdefinisi—periksa pembaginya dulu dengan if.";
  }
  return "Periksa baris yang ditandai untuk salah ketik, titik dua yang hilang, atau tanda kutip/kurung yang tidak berpasangan.";
}
