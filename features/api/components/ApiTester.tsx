import { FormEvent, useRef, useState } from 'react';
import CopyButton from '../../../components/ui/CopyButton';
import { formatJson, parseHeaders } from '../../../lib/tools';
import styles from '../../../styles/Tool.module.css';

interface Reply {
  status: number;
  statusText: string;
  ms: number;
  bytes: number;
  headers: string;
  body: string;
}

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

export default function ApiTester() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState('');
  const [body, setBody] = useState('');
  const [reply, setReply] = useState<Reply | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const running = useRef<AbortController | null>(null);
  const hasBody = method !== 'GET' && method !== 'HEAD';

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setReply(null);
    let target: URL;
    let sendHeaders: Record<string, string>;
    try {
      target = new URL(/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
      sendHeaders = parseHeaders(headers);
    } catch (err) {
      setError(err instanceof TypeError ? 'Enter a full address, like https://api.example.com/users' : (err as Error).message);
      return;
    }
    if (hasBody && body.trim() && !Object.keys(sendHeaders).some((h) => h.toLowerCase() === 'content-type')) {
      sendHeaders['Content-Type'] = /^\s*[{[]/.test(body) ? 'application/json' : 'text/plain';
    }
    const control = new AbortController();
    running.current = control;
    const timer = setTimeout(() => control.abort(), 30000);
    const start = performance.now();
    setBusy(true);
    try {
      const res = await fetch(target.href, { method, headers: sendHeaders, body: hasBody && body ? body : undefined, signal: control.signal, credentials: 'omit' });
      const text = await res.text();
      let shown = text;
      try {
        shown = formatJson(text);
      } catch {
        // not JSON, show it as it came
      }
      const list: string[] = [];
      res.headers.forEach((value, name) => list.push(`${name}: ${value}`));
      setReply({ status: res.status, statusText: res.statusText, ms: Math.round(performance.now() - start), bytes: new TextEncoder().encode(text).length, headers: list.join('\n'), body: shown });
    } catch {
      setError(control.signal.aborted
        ? 'Stopped, or no answer within 30 seconds.'
        : 'No answer could be read. The address may be wrong or down, or the server may not allow requests from other websites (CORS).');
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  };

  return (
    <form className={styles.tool} onSubmit={send}>
      <div className={styles.row}>
        <select className={styles.select} value={method} onChange={(e) => setMethod(e.target.value)} aria-label="Method">
          {METHODS.map((m) => <option key={m}>{m}</option>)}
        </select>
        <div className={styles.grow}>
          <input className={styles.input} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com/users" aria-label="Address" required spellCheck={false} />
        </div>
        {busy
          ? <button type="button" className={styles.button} onClick={() => running.current?.abort()}>Stop</button>
          : <button className={`${styles.button} ${styles.primary}`}>Send</button>}
      </div>
      <div className={styles.two}>
        <label className={styles.field}>
          Headers, one per line
          <textarea className={`${styles.area} ${styles.short}`} value={headers} onChange={(e) => setHeaders(e.target.value)} placeholder="Accept: application/json" spellCheck={false} />
        </label>
        <label className={styles.field}>
          Body
          <textarea className={`${styles.area} ${styles.short}`} value={body} onChange={(e) => setBody(e.target.value)} disabled={!hasBody} placeholder={hasBody ? '{"name": "test"}' : `${method} requests have no body`} spellCheck={false} />
        </label>
      </div>
      <p className={styles.note}>Requests go straight from your browser to the address. Nothing you type here is saved.</p>
      {busy && <p className={styles.note} role="status">Waiting for an answer…</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {reply && (
        <>
          <p role="status"><b className={reply.status < 400 ? styles.good : styles.bad}>{reply.status} {reply.statusText}</b> in {reply.ms} ms, {reply.bytes.toLocaleString()} bytes</p>
          <pre className={styles.output}>{reply.body || '(empty)'}</pre>
          <div className={styles.row}><CopyButton text={reply.body} /></div>
          <details>
            <summary>Response headers</summary>
            <pre className={styles.output}>{reply.headers || 'The server did not share any.'}</pre>
          </details>
        </>
      )}
    </form>
  );
}
