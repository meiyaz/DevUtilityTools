import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import CopyButton from '../../../components/ui/CopyButton';
import { compareJson, formatJson, parseJson } from '../../../lib/tools';
import styles from '../../../styles/Tool.module.css';
import json from '../../../styles/JsonHighlighter.module.css';

type Mode = 'format' | 'tree' | 'compare';
const MODES: Record<Mode, string> = { format: 'Format', tree: 'Tree', compare: 'Compare' };

function Value({ value }: { value: unknown }) {
  if (typeof value === 'string') return <span className={json.string}>{JSON.stringify(value)}</span>;
  if (typeof value === 'number') return <span className={json.number}>{String(value)}</span>;
  if (typeof value === 'boolean') return <span className={json.boolean}>{String(value)}</span>;
  return <span className={json.nullValue}>null</span>;
}

function Node({ name, value, depth }: { name?: string; value: unknown; depth: number }) {
  const [open, setOpen] = useState(depth < 2);
  const label = name === undefined ? null : <span className={json.key}>{name}: </span>;
  if (typeof value !== 'object' || value === null) {
    return <div>{label}<Value value={value} /></div>;
  }
  const items: [string, unknown][] = Array.isArray(value) ? value.map((v, i) => [String(i), v]) : Object.entries(value);
  const count = Array.isArray(value) ? `[${items.length}]` : `{${items.length}}`;
  // children are drawn only when open, so big files stay quick
  return (
    <details className={styles.tree} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{label}{count}</summary>
      {open && items.map(([key, v]) => <Node key={key} name={key} value={v} depth={depth + 1} />)}
    </details>
  );
}

const short = (value: unknown) => {
  const text = JSON.stringify(value);
  return text === undefined ? '' : text.length > 200 ? `${text.slice(0, 200)}…` : text;
};

export default function JsonTools() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('format');
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [indent, setIndent] = useState(2);

  useEffect(() => {
    const wanted = String(router.query.mode || '');
    if (wanted in MODES) setMode(wanted as Mode);
  }, [router.query.mode]);

  const attempt = <T,>(fn: () => T): { result?: T; error?: string } => {
    try {
      return { result: fn() };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid JSON' };
    }
  };

  const formatted = mode === 'format' && left.trim() ? attempt(() => formatJson(left, indent)) : {};
  const tree = mode === 'tree' && left.trim() ? attempt(() => ({ value: parseJson(left) })) : {};
  const a = mode === 'compare' && left.trim() ? attempt(() => ({ value: parseJson(left) })) : {};
  const b = mode === 'compare' && right.trim() ? attempt(() => ({ value: parseJson(right) })) : {};
  const diffs = a.result && b.result ? compareJson(a.result.value, b.result.value) : null;

  return (
    <div className={styles.tool}>
      <div className={styles.row}>
        {(Object.keys(MODES) as Mode[]).map((m) => (
          <button key={m} type="button" className={styles.button} aria-pressed={mode === m} onClick={() => setMode(m)}>{MODES[m]}</button>
        ))}
        {mode === 'format' && (
          <label className={styles.check}>
            Spacing
            <select className={styles.select} value={indent} onChange={(e) => setIndent(Number(e.target.value))}>
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
              <option value={0}>One line</option>
            </select>
          </label>
        )}
      </div>

      <div className={styles.two}>
        <label className={styles.field}>
          {mode === 'compare' ? 'First JSON' : 'JSON'}
          <textarea className={styles.area} value={left} onChange={(e) => setLeft(e.target.value)} placeholder='{"name": "test", "ids": [1, 2]}' spellCheck={false} />
        </label>
        {mode === 'format' && (
          <label className={styles.field}>
            Result
            <textarea className={styles.area} value={formatted.result || ''} readOnly spellCheck={false} />
          </label>
        )}
        {mode === 'tree' && (
          <div className={styles.field}>
            Tree
            <div className={styles.output}>{tree.result ? <Node key={left} value={tree.result.value} depth={0} /> : null}</div>
          </div>
        )}
        {mode === 'compare' && (
          <label className={styles.field}>
            Second JSON
            <textarea className={styles.area} value={right} onChange={(e) => setRight(e.target.value)} spellCheck={false} />
          </label>
        )}
      </div>

      {(formatted.error || tree.error) && <p className={styles.error} role="alert">{formatted.error || tree.error}</p>}
      {a.error && <p className={styles.error} role="alert">First JSON: {a.error}</p>}
      {b.error && <p className={styles.error} role="alert">Second JSON: {b.error}</p>}
      {mode === 'format' && <div className={styles.row}><CopyButton text={formatted.result || ''} /></div>}

      {diffs && diffs.length === 0 && <p className={styles.note}>No differences. The order of keys is ignored.</p>}
      {diffs && diffs.length > 0 && (
        <>
          <p className={styles.note}>{diffs.length} difference{diffs.length === 1 ? '' : 's'}{diffs.length > 500 ? ', showing the first 500' : ''}</p>
          <table className={styles.diffs}>
            <thead><tr><th>Where</th><th>First</th><th>Second</th></tr></thead>
            <tbody>
              {diffs.slice(0, 500).map((d) => (
                <tr key={d.path}>
                  <td className={d.kind === 'added' ? styles.good : d.kind === 'removed' ? styles.bad : styles.changed}>{d.path}</td>
                  <td>{d.kind === 'added' ? 'not there' : short(d.left)}</td>
                  <td>{d.kind === 'removed' ? 'not there' : short(d.right)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
