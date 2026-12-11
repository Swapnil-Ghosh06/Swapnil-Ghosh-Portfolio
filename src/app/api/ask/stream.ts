// Reading the model's answer while it is still being written. The model replies with JSON ({"answer": "...",
// "actions": [...]}, answer first), so the answer text can be shown before the JSON is complete. Pure functions.

const ESC: Record<string, string> = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };

/** The part of the "answer" string that has arrived so far in a partial JSON reply. Stops before a half-sent escape. */
export function answerSoFar(raw: string): string {
  const m = /"answer"\s*:\s*"/.exec(raw);
  if (!m) return "";
  let out = "";
  for (let i = m.index + m[0].length; i < raw.length; i++) {
    const c = raw[i];
    if (c === '"') break;
    if (c !== "\\") {
      out += c;
      continue;
    }
    const n = raw[i + 1];
    if (n === undefined) break;
    if (n === "u") {
      const hex = raw.slice(i + 2, i + 6);
      if (hex.length < 4) break;
      out += String.fromCharCode(parseInt(hex, 16));
      i += 5;
    } else {
      out += ESC[n] ?? n;
      i += 1;
    }
  }
  return out;
}

/** Splits an SSE byte stream's text into complete `data:` payloads; returns them and the unfinished remainder. */
export function sseEvents(buffer: string): { events: string[]; rest: string } {
  const parts = buffer.split(/\r?\n\r?\n/);
  const rest = parts.pop() ?? "";
  const events = parts
    .map((p) =>
      p
        .split(/\r?\n/)
        .filter((l) => l.startsWith("data:"))
        .map((l) => l.slice(5).trimStart())
        .join("\n"),
    )
    .filter(Boolean);
  return { events, rest };
}
