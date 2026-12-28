import { FormEvent, useEffect, useState } from 'react';
import CopyButton from '../../../components/ui/CopyButton';
import { newUuid } from '../../../lib/tools';
import styles from '../../../styles/Tool.module.css';

interface Snippet {
  id: string;
  title: string;
  code: string;
}

const KEY = 'devtools.snippets';
const EMPTY: Snippet = { id: '', title: '', code: '' };

export default function Snippets() {
  const [list, setList] = useState<Snippet[]>([]);
  const [draft, setDraft] = useState<Snippet>(EMPTY);
  const [find, setFind] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (Array.isArray(saved)) setList(saved);
    } catch {
      setError('Saved snippets could not be read in this browser.');
    }
  }, []);

  const store = (next: Snippet[]) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setList(next);
      setError('');
      return true;
    } catch {
      setError('Not saved. This browser’s storage is full or turned off.');
      return false;
    }
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    const item = { ...draft, title: draft.title.trim(), id: draft.id || newUuid() };
    if (store(draft.id ? list.map((s) => (s.id === item.id ? item : s)) : [item, ...list])) setDraft(EMPTY);
  };

  const remove = (s: Snippet) => {
    if (!window.confirm(`Delete "${s.title}"?`)) return;
    store(list.filter((x) => x.id !== s.id));
    if (draft.id === s.id) setDraft(EMPTY);
  };

  const word = find.trim().toLowerCase();
  const shown = list.filter((s) => !word || `${s.title}\n${s.code}`.toLowerCase().includes(word));

  return (
    <div className={styles.tool}>
      <form className={styles.panel} onSubmit={save}>
        <h2>{draft.id ? 'Edit snippet' : 'New snippet'}</h2>
        <label className={styles.field}>
          Title
          <input className={styles.input} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required maxLength={120} />
        </label>
        <label className={styles.field}>
          Code
          <textarea className={`${styles.area} ${styles.short}`} value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value })} required spellCheck={false} />
        </label>
        <div className={styles.row}>
          <button className={`${styles.button} ${styles.primary}`}>Save snippet</button>
          {draft.id && <button type="button" className={styles.button} onClick={() => setDraft(EMPTY)}>Cancel</button>}
        </div>
        <p className={styles.note}>Snippets stay in this browser only. Clearing site data deletes them.</p>
      </form>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {list.length > 0 && (
        <label className={styles.field}>
          Find
          <input className={styles.input} type="search" value={find} onChange={(e) => setFind(e.target.value)} />
        </label>
      )}
      {list.length > 0 && shown.length === 0 && <p className={styles.note}>No snippet matches that.</p>}
      {shown.map((s) => (
        <section key={s.id} className={styles.panel}>
          <h2>{s.title}</h2>
          <pre className={styles.output}>{s.code}</pre>
          <div className={styles.row}>
            <CopyButton text={s.code} />
            <button type="button" className={styles.button} onClick={() => { setDraft(s); window.scrollTo(0, 0); }}>Edit</button>
            <button type="button" className={styles.button} onClick={() => remove(s)}>Delete</button>
          </div>
        </section>
      ))}
    </div>
  );
}
