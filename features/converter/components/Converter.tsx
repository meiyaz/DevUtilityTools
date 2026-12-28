import { useState } from 'react';
import CopyButton from '../../../components/ui/CopyButton';
import styles from '../../../styles/Tool.module.css';

interface ConverterProps {
  encode: (text: string, option: boolean) => string;
  decode: (text: string) => string;
  optionLabel: string;
  sample: string;
}

// Shared by the Base64 and URL pages.
export default function Converter({ encode, decode, optionLabel, sample }: ConverterProps) {
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('');
  const [option, setOption] = useState(false);

  let output = '';
  let error = '';
  if (input) {
    try {
      output = mode === 'encode' ? encode(input, option) : decode(input);
    } catch (err) {
      error = err instanceof Error ? err.message : 'This text could not be converted.';
    }
  }

  const swap = () => {
    setMode(mode === 'encode' ? 'decode' : 'encode');
    setInput(output);
  };

  return (
    <div className={styles.tool}>
      <div className={styles.row}>
        <button type="button" className={styles.button} aria-pressed={mode === 'encode'} onClick={() => setMode('encode')}>Encode</button>
        <button type="button" className={styles.button} aria-pressed={mode === 'decode'} onClick={() => setMode('decode')}>Decode</button>
        {mode === 'encode' && (
          <label className={styles.check}>
            <input type="checkbox" checked={option} onChange={(e) => setOption(e.target.checked)} />
            {optionLabel}
          </label>
        )}
      </div>
      <div className={styles.two}>
        <label className={styles.field}>
          {mode === 'encode' ? 'Text' : 'Encoded text'}
          <textarea className={styles.area} value={input} onChange={(e) => setInput(e.target.value)} placeholder={mode === 'encode' ? sample : ''} spellCheck={false} />
        </label>
        <label className={styles.field}>
          Result
          <textarea className={styles.area} value={output} readOnly spellCheck={false} />
        </label>
      </div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.row}>
        <CopyButton text={output} />
        <button type="button" className={styles.button} onClick={swap} disabled={!output}>Use result as input</button>
        <button type="button" className={styles.button} onClick={() => setInput('')} disabled={!input}>Clear</button>
      </div>
    </div>
  );
}
