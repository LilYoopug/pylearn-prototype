const KW = new Set(["print","if","else","elif","for","in","range","def","return","True","False","None","pass","while","import"]);
const tok = /("[^"]*"|'[^']*'|#.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;
// Tiny Python highlighter: enough for lesson snippets, no dependency.
export function highlight(line: string) {
  return line.split(tok).map((p, i) => {
    if (!p) return null;
    let cls = "";
    if (/^["']/.test(p)) cls = "t-str"; else if (p[0] === "#") cls = "t-com";
    else if (/^\d/.test(p)) cls = "t-num"; else if (KW.has(p)) cls = "t-kw";
    return cls ? <span key={i} className={cls}>{p}</span> : p;
  });
}
export default function Code({ code, blank }: { code: string; blank?: string | null }) {
  return (
    <pre className="code" aria-label="Kode Python">
      {code.split("\n").map((ln, i) => {
        const parts = ln.split("___");
        return (
          <div key={i} className="ln">
            {parts.map((p, j) => (
              <span key={j}>{highlight(p)}{j < parts.length - 1 && <span className={"slot" + (blank ? " filled" : "")}>{blank || "\u00a0\u00a0\u00a0"}</span>}</span>
            ))}
          </div>
        );
      })}
    </pre>
  );
}
