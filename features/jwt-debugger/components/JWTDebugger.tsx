import { useState, ChangeEvent, useRef } from 'react';
import { jwtDecode } from 'jwt-decode';
import styles from '../../../styles/JWTDebugger.module.css';
import { readTokenTimes } from '../../../lib/tools';
import JsonHighlighter from '../../../components/ui/JsonHighlighter';

interface DecodedToken {
  [key: string]: any;
}

export default function JWTDebugger() {
  const [token, setToken] = useState<string>('');
  const [header, setHeader] = useState<DecodedToken>({});
  const [payload, setPayload] = useState<DecodedToken>({});
  const [error, setError] = useState<string>('');
  const [tokenParts, setTokenParts] = useState({ header: '', payload: '', signature: '' });

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlighterRef = useRef<HTMLDivElement>(null);

  const handleTokenChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    // Copied from a request it often comes with "Bearer" in front or a line break at the end
    const newToken = e.target.value.replace(/^\s*(authorization:\s*)?bearer\s+/i, '').trim();
    setToken(newToken);
    setError('');
    setTokenParts({ header: '', payload: '', signature: '' });

    if (newToken.trim() === '') {
      setHeader({});
      setPayload({});
      return;
    }

    try {
      const parts = newToken.split('.');
      if (parts.length === 3) {
        setTokenParts({ header: parts[0], payload: parts[1], signature: parts[2] });
      } else {
        setTokenParts({ header: newToken, payload: '', signature: '' });
      }

      const decodedHeader = jwtDecode<DecodedToken>(newToken, { header: true });
      const decodedPayload = jwtDecode<DecodedToken>(newToken);
      setHeader(decodedHeader);
      setPayload(decodedPayload);
    } catch (err) {
      setHeader({});
      setPayload({});
      setError('Invalid token');
    }
  };

  const handleScroll = () => {
    if (highlighterRef.current && textareaRef.current) {
      highlighterRef.current.scrollTop = textareaRef.current.scrollTop;
      highlighterRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.editor}>
        <div ref={highlighterRef} className={styles.highlighterOverlay}>
          <span className={styles.headerPart}>{tokenParts.header}</span>
          {tokenParts.payload && <span style={{ color: 'white' }}>.</span>}
          <span className={styles.payloadPart}>{tokenParts.payload}</span>
          {tokenParts.signature && <span style={{ color: 'white' }}>.</span>}
          <span className={styles.signaturePart}>{tokenParts.signature}</span>
        </div>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={token}
          onChange={handleTokenChange}
          onScroll={handleScroll}
          placeholder="Paste your JWT here"
        />
        {error && <div className={styles.error}>{error}</div>}
      </div>
      <div className={styles.output}>
        <div>
          <h3 className={styles.subtitle}>Header</h3>
          {Object.keys(header).length > 0 ? (
            <JsonHighlighter json={header} />
          ) : (
            <pre className={styles.pre}>{'{}'}</pre>
          )}
        </div>
        <div>
          <h3 className={styles.subtitle}>Payload</h3>
          {Object.keys(payload).length > 0 ? (
            <JsonHighlighter json={payload} />
          ) : (
            <pre className={styles.pre}>{'{}'}</pre>
          )}
          {readTokenTimes(payload).map((line) => (
            <p key={line}>{line}</p>
          ))}
          {Object.keys(payload).length > 0 && <p>The signature is not checked here, so anybody could have written this token.</p>}
        </div>
      </div>
    </div>
  );
}
