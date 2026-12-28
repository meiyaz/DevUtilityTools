import { useEffect, useState } from 'react';
import CopyButton from '../../../components/ui/CopyButton';
import { hashText, newUuid, readTime } from '../../../lib/tools';
import styles from '../../../styles/Tool.module.css';

function Uuids() {
  const [count, setCount] = useState(1);
  const [ids, setIds] = useState<string[]>([]);
  return (
    <section className={styles.panel}>
      <h2>UUID generator</h2>
      <div className={styles.row}>
        <label className={styles.check}>
          How many
          <input className={`${styles.input} ${styles.select}`} type="number" min={1} max={100} value={count} onChange={(e) => setCount(Number(e.target.value))} />
        </label>
        <button type="button" className={styles.button} onClick={() => setIds(Array.from({ length: Math.min(100, Math.max(1, Math.floor(count) || 1)) }, newUuid))}>Generate</button>
        <CopyButton text={ids.join('\n')} />
      </div>
      <pre className={styles.output}>{ids.join('\n')}</pre>
    </section>
  );
}

function Hashes() {
  const [text, setText] = useState('');
  const [algorithm, setAlgorithm] = useState('SHA-256');
  const [hash, setHash] = useState('');
  useEffect(() => {
    let current = true;
    if (!text) {
      setHash('');
    } else if (!crypto.subtle) {
      setHash('Hashing needs a secure (https) page.');
    } else {
      hashText(text, algorithm).then((h) => current && setHash(h));
    }
    return () => {
      current = false;
    };
  }, [text, algorithm]);
  return (
    <section className={styles.panel}>
      <h2>Hash text</h2>
      <label className={styles.field}>
        Text
        <textarea className={`${styles.area} ${styles.short}`} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      </label>
      <div className={styles.row}>
        <select className={styles.select} value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} aria-label="Hash type">
          {['SHA-256', 'SHA-384', 'SHA-512', 'SHA-1'].map((a) => <option key={a}>{a}</option>)}
        </select>
        <CopyButton text={hash} />
      </div>
      <pre className={styles.output}>{hash}</pre>
      <p className={styles.note}>Don’t use these to store passwords. Use bcrypt or Argon2 for that.</p>
    </section>
  );
}

function Times() {
  const [text, setText] = useState('');
  let date: Date | null = null;
  let error = '';
  if (text.trim()) {
    try {
      date = readTime(text);
    } catch (err) {
      error = (err as Error).message;
    }
  }
  return (
    <section className={styles.panel}>
      <h2>Timestamp converter</h2>
      <div className={styles.row}>
        <div className={styles.grow}>
          <input className={styles.input} value={text} onChange={(e) => setText(e.target.value)} placeholder="1767225600 or 2026-01-01 10:30" aria-label="Unix time or date" />
        </div>
        <button type="button" className={styles.button} onClick={() => setText(String(Math.floor(Date.now() / 1000)))}>Now</button>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {date && (
        <pre className={styles.output}>{[
          `Seconds       ${Math.floor(date.getTime() / 1000)}`,
          `Milliseconds  ${date.getTime()}`,
          `UTC           ${date.toISOString()}`,
          `Your time     ${date.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'long' })}`,
        ].join('\n')}</pre>
      )}
    </section>
  );
}

export default function Utilities() {
  return (
    <div className={styles.tool}>
      <Uuids />
      <Times />
      <Hashes />
    </div>
  );
}
