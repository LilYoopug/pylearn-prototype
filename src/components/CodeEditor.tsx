import { useRef } from "react";

const KEYWORDS = new Set([
  "def", "return", "if", "elif", "else", "for", "in", "while",
  "break", "continue", "pass", "and", "or", "not", "is",
  "True", "False", "None", "import", "from", "as",
]);

const BUILTINS = new Set([
  "print", "len", "range", "int", "float", "str", "bool",
  "list", "dict", "sum", "min", "max", "abs", "round",
  "enumerate", "type", "any", "all", "append", "isdigit",
  "isalpha", "lower", "upper", "strip", "split", "join",
]);

const TOKEN_RE = /(f?"[^"]*"|f?'[^']*'|#.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;

function highlightLine(line: string) {
  return line.split(TOKEN_RE).map((part, i) => {
    if (!part) return null;
    if (/^f?["']/.test(part)) return <span key={i} className="t-str">{part}</span>;
    if (part[0] === "#") return <span key={i} className="t-com">{part}</span>;
    if (/^\d/.test(part)) return <span key={i} className="t-num">{part}</span>;
    if (KEYWORDS.has(part)) return <span key={i} className="t-kw">{part}</span>;
    if (BUILTINS.has(part)) return <span key={i} className="t-fn">{part}</span>;
    return part;
  });
}

type Props = {
  value: string;
  onChange: (next: string) => void;
  onRun?: () => void;
  onCursorChange?: (pos: { line: number; col: number }) => void;
  errorLine?: number;
  rows?: number;
  label?: string;
};

export default function CodeEditor({
  value,
  onChange,
  onRun,
  onCursorChange,
  errorLine,
  rows = 8,
  label = "Editor Python",
}: Props) {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  const preRef = useRef<HTMLPreElement | null>(null);
  const lines = value.split("\n");

  const syncCursor = (el: HTMLTextAreaElement) => {
    if (!onCursorChange) return;
    const before = el.value.slice(0, el.selectionStart);
    const parts = before.split("\n");
    onCursorChange({ line: parts.length, col: parts[parts.length - 1].length + 1 });
  };

  const syncScroll = (el: HTMLTextAreaElement) => {
    if (preRef.current) {
      preRef.current.scrollLeft = el.scrollLeft;
      preRef.current.scrollTop = el.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onRun?.();
      return;
    }
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;

    if (e.key === "Tab") {
      e.preventDefault();
      const next = value.slice(0, start) + "    " + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.selectionStart = ref.current.selectionEnd = start + 4;
          syncCursor(ref.current);
          syncScroll(ref.current);
        }
      });
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const curLine = value.slice(lineStart, start);
      const baseIndent = curLine.match(/^ */)?.[0] ?? "";
      const extra = curLine.trimEnd().endsWith(":") ? "    " : "";
      const insert = "\n" + baseIndent + extra;
      const next = value.slice(0, start) + insert + value.slice(end);
      onChange(next);
      requestAnimationFrame(() => {
        if (ref.current) {
          const pos = start + insert.length;
          ref.current.selectionStart = ref.current.selectionEnd = pos;
          syncCursor(ref.current);
          syncScroll(ref.current);
        }
      });
    }
  };

  return (
    <div className="lab-editor">
      <div className="lab-gutter" aria-hidden>
        {lines.map((_, i) => (
          <span key={i} className={errorLine === i + 1 ? "err" : undefined}>
            {i + 1}
          </span>
        ))}
      </div>
      <div className="lab-editor-field">
        <pre ref={preRef} className="lab-highlight mono" aria-hidden>
          {lines.map((ln, i) => (
            <div key={i} className={"lab-hl-ln" + (errorLine === i + 1 ? " err" : "")}>
              {ln ? highlightLine(ln) : "\u200b"}
            </div>
          ))}
        </pre>
        <textarea
          ref={ref}
          className="lab-textarea mono"
          aria-label={label}
          value={value}
          rows={Math.max(rows, lines.length)}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          onScroll={(e) => syncScroll(e.currentTarget)}
          onChange={(e) => {
            onChange(e.target.value);
            syncCursor(e.currentTarget);
            syncScroll(e.currentTarget);
          }}
          onClick={(e) => syncCursor(e.currentTarget)}
          onKeyUp={(e) => syncCursor(e.currentTarget)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
}
