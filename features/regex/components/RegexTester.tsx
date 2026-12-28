import { ReactNode, useEffect, useState } from 'react';
import styles from '../../../styles/Tool.module.css';

interface Match {
  at: number;
  text: string;
  groups: (string | null)[];
  names: Record<string, string | null>;
}

// Runs in a worker, so a slow pattern can be stopped without freezing the page.
const WORKER = `onmessage = function (e) {
  try {
    var re = new RegExp(e.data.pattern, e.data.flags), out = [], m;
    while ((m = re.exec(e.data.text)) && out.length < 1000) {
      out.push({ at: m.index, text: m[0], groups: m.slice(1).map(function (g) { return g === undefined ? null : g; }), names: Object.assign({}, m.groups || {}) });
      if (!re.global) break;
      if (m[0] === '') re.lastIndex += 1;
    }
    postMessage({ matches: out });
  } catch (err) { postMessage({ error: err.message }); }
};`;

const FLAGS: [string, string][] = [['g', 'All matches'], ['i', 'Ignore case'], ['m', 'Each line'], ['s', 'Dot matches new lines'], ['u', 'Unicode']];

export default function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('');
  const [matches, setMatches] = useState<Match[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setMatches([]);
    setError('');
    if (!pattern || !text) return undefined;
    const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
    const worker = new Worker(url);
    const timer = setTimeout(() => {
      worker.terminate();
      setError('Stopped after 2 seconds. This pattern is very slow on this text, often because of nested repeats like (a+)+.');
    }, 2000);
    worker.onmessage = (e) => {
      clearTimeout(timer);
      if (e.data.error) setError(e.data.error);
      else setMatches(e.data.matches);
    };
    worker.postMessage({ pattern, flags, text });
    return () => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
    };
  }, [pattern, flags, text]);

  const shown: ReactNode[] = [];
  let last = 0;
  matches.forEach((m, i) => {
    if (!m.text) return;
    shown.push(text.slice(last, m.at), <mark key={i}>{m.text}</mark>);
    last = m.at + m.text.length;
  });
  shown.push(text.slice(last));

  return (
    <div className={styles.tool}>
      <label className={styles.field}>
        Pattern
        <input className={styles.input} value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="(\w+)@(\w+)\.com" spellCheck={false} autoCapitalize="none" />
      </label>
      <div className={styles.row}>
        {FLAGS.map(([flag, label]) => (
          <label key={flag} className={styles.check}>
            <input type="checkbox" checked={flags.includes(flag)} onChange={() => setFlags(flags.includes(flag) ? flags.replace(flag, '') : flags + flag)} />
            {label} ({flag})
          </label>
        ))}
      </div>
      <div className={styles.two}>
        <label className={styles.field}>
          Text to search
          <textarea className={styles.area} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
        </label>
        <div className={styles.field}>
          Matches
          <div className={styles.output}>{shown}</div>
        </div>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {!error && pattern && text && <p className={styles.note} role="status">{matches.length === 0 ? 'No match' : `${matches.length}${matches.length === 1000 ? '+' : ''} match${matches.length === 1 ? '' : 'es'}`}</p>}
      {matches.some((m) => m.groups.length > 0) && (
        <table className={styles.diffs}>
          <thead><tr><th>Position</th><th>Match</th><th>Groups</th></tr></thead>
          <tbody>
            {matches.slice(0, 200).map((m, i) => (
              <tr key={i}>
                <td>{m.at}</td>
                <td>{m.text}</td>
                <td>{m.groups.map((g, n) => `${n + 1}: ${g === null ? 'none' : g}`).join(', ')}{Object.keys(m.names).length > 0 ? ` (${Object.entries(m.names).map(([k, v]) => `${k}: ${v}`).join(', ')})` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
