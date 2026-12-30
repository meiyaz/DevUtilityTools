// Plain functions behind the tools. No React here, so they are easy to test.

export function encodeBase64(text: string, urlSafe = false): string {
  let binary = '';
  new TextEncoder().encode(text).forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  const out = btoa(binary);
  return urlSafe ? out.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : out;
}

// Accepts normal and URL-safe Base64, with or without padding and line breaks.
export function decodeBase64(text: string): string {
  const clean = text.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  if (!/^[A-Za-z0-9+/]*$/.test(clean) || clean.length % 4 === 1) {
    throw new Error('This is not valid Base64.');
  }
  const bytes = Uint8Array.from(atob(clean), (c) => c.charCodeAt(0));
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new Error('This Base64 holds a file or other binary data, not text.');
  }
}

export function encodeUrl(text: string, wholeUrl = false): string {
  return wholeUrl ? encodeURI(text) : encodeURIComponent(text);
}

export function decodeUrl(text: string): string {
  try {
    return decodeURIComponent(text.replace(/\+/g, ' '));
  } catch {
    throw new Error('A % sign here is not followed by a valid code.');
  }
}

// Finds where JSON goes wrong. Browsers word this differently and some leave the place out.
function findJsonError(text: string): { at: number; message: string } | null {
  const TOKEN = /\s*(?:("(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*")|(-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?(?![\w.])|(?:true|false|null)(?!\w))|([{}[\]:,]))/y;
  const stack: string[] = [];
  let at = 0;
  let expect: 'value' | 'first' | 'key' | 'firstKey' | 'colon' | 'next' | 'end' = 'value';
  const names = { value: 'a value', first: 'a value or ]', key: 'a name in double quotes', firstKey: 'a name in double quotes or }', colon: 'a colon', next: 'a comma or closing bracket', end: 'nothing more' };
  const wrong = () => {
    const skip = /\s*/y;
    skip.lastIndex = at;
    skip.exec(text);
    const found = text[skip.lastIndex];
    if (found === undefined) return { at: skip.lastIndex, message: `The JSON ends too early. Expected ${names[expect]}` };
    if (found === '"' && (expect === 'value' || expect === 'first' || expect === 'key' || expect === 'firstKey')) return { at: skip.lastIndex, message: 'This text is not closed, or has a line break or a wrong \\ in it' };
    return { at: skip.lastIndex, message: `Expected ${names[expect]}, but found ${found}` };
  };
  const afterValue = () => (stack.length ? 'next' : 'end');
  const end = text.trimEnd().length;
  while (at < end) {
    TOKEN.lastIndex = at;
    const m = TOKEN.exec(text);
    if (!m || expect === 'end') return wrong();
    const [, str, literal, mark] = m;
    const inObject = stack[stack.length - 1] === '{';
    if ((expect === 'key' || expect === 'firstKey') && str) expect = 'colon';
    else if (expect === 'firstKey' && mark === '}') { stack.pop(); expect = afterValue(); }
    else if (expect === 'colon' && mark === ':') expect = 'value';
    else if ((expect === 'value' || expect === 'first') && (str || literal)) expect = afterValue();
    else if ((expect === 'value' || expect === 'first') && mark === '{') { stack.push('{'); expect = 'firstKey'; }
    else if ((expect === 'value' || expect === 'first') && mark === '[') { stack.push('['); expect = 'first'; }
    else if (expect === 'first' && mark === ']') { stack.pop(); expect = afterValue(); }
    else if (expect === 'next' && mark === ',') expect = inObject ? 'key' : 'value';
    else if (expect === 'next' && mark === (inObject ? '}' : ']')) { stack.pop(); expect = afterValue(); }
    else return wrong();
    at = TOKEN.lastIndex;
  }
  return expect === 'end' ? null : wrong();
}

export function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch (err) {
    const found = findJsonError(text);
    if (!found) throw new Error(err instanceof Error ? err.message : 'Invalid JSON');
    const before = text.slice(0, found.at).split('\n');
    throw new Error(`${found.message}, at line ${before.length}, column ${before[before.length - 1].length + 1}.`);
  }
}

// Re-spaces the original text instead of parsing and printing it again,
// so long numbers like 12345678901234567890 and 1.0 stay exactly as typed.
export function formatJson(text: string, indent = 2): string {
  parseJson(text);
  const tokens = text.match(/"(?:\\.|[^"\\])*"|[{}[\]:,]|[^\s{}[\]:,"]+/g) || [];
  if (indent === 0) return tokens.join('');
  let out = '';
  let depth = 0;
  const line = () => '\n' + ' '.repeat(indent * depth);
  tokens.forEach((token, i) => {
    if (token === '{' || token === '[') {
      out += token;
      if (tokens[i + 1] !== '}' && tokens[i + 1] !== ']') {
        depth += 1;
        out += line();
      }
    } else if (token === '}' || token === ']') {
      if (tokens[i - 1] !== '{' && tokens[i - 1] !== '[') {
        depth -= 1;
        out += line();
      }
      out += token;
    } else if (token === ',') {
      out += ',' + line();
    } else if (token === ':') {
      out += ': ';
    } else {
      out += token;
    }
  });
  return out;
}

export interface Difference {
  path: string;
  kind: 'added' | 'removed' | 'changed';
  left?: unknown;
  right?: unknown;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function compareJson(left: unknown, right: unknown, path = '$'): Difference[] {
  if (Object.is(left, right)) return [];
  if (Array.isArray(left) && Array.isArray(right)) {
    const out: Difference[] = [];
    for (let i = 0; i < Math.max(left.length, right.length); i += 1) {
      const at = `${path}[${i}]`;
      if (i >= left.length) out.push({ path: at, kind: 'added', right: right[i] });
      else if (i >= right.length) out.push({ path: at, kind: 'removed', left: left[i] });
      else out.push(...compareJson(left[i], right[i], at));
    }
    return out;
  }
  if (isObject(left) && isObject(right)) {
    const out: Difference[] = [];
    Array.from(new Set([...Object.keys(left), ...Object.keys(right)])).forEach((key) => {
      const at = /^[A-Za-z_$][\w$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
      const inLeft = Object.prototype.hasOwnProperty.call(left, key);
      const inRight = Object.prototype.hasOwnProperty.call(right, key);
      if (!inLeft) out.push({ path: at, kind: 'added', right: right[key] });
      else if (!inRight) out.push({ path: at, kind: 'removed', left: left[key] });
      else out.push(...compareJson(left[key], right[key], at));
    });
    return out;
  }
  return [{ path, kind: 'changed', left, right }];
}

// "Name: value" lines, as copied from browser dev tools
export function parseHeaders(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  text.split('\n').forEach((line, i) => {
    if (!line.trim()) return;
    const colon = line.indexOf(':');
    if (colon < 1) throw new Error(`Header line ${i + 1} should look like "Name: value".`);
    out[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  });
  return out;
}

// Accepts seconds, milliseconds or any date text.
export function readTime(text: string): Date {
  const t = text.trim();
  let date: Date;
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    const n = Number(t);
    date = new Date(Math.abs(n) < 1e11 ? n * 1000 : n);
  } else {
    date = new Date(t);
  }
  if (!t || Number.isNaN(date.getTime())) throw new Error('Enter a Unix time like 1767225600, or a date like 2026-01-01 10:30.');
  return date;
}

// The times in a token are Unix seconds. This says them in words.
export function readTokenTimes(payload: Record<string, unknown>, now = Date.now()): string[] {
  const words: [string, string][] = [['iat', 'Issued'], ['nbf', 'Not valid before'], ['exp', '']];
  return words.flatMap(([name, label]) => {
    const seconds = payload[name];
    if (typeof seconds !== 'number' || Number.isNaN(new Date(seconds * 1000).getTime())) return [];
    const time = new Date(seconds * 1000);
    return [`${label || (time.getTime() <= now ? 'Expired' : 'Expires')} ${time.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })}`];
  });
}

export async function hashText(text: string, algorithm: string): Promise<string> {
  const digest = await crypto.subtle.digest(algorithm, new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function newUuid(): string {
  if (crypto.randomUUID) return crypto.randomUUID();
  // plain http pages have no randomUUID
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = Array.from(b).map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
