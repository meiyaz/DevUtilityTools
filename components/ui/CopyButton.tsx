import { useState } from 'react';
import styles from '../../styles/Tool.module.css';

export default function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
    } catch {
      setLabel('Select and copy by hand');
    }
    setTimeout(() => setLabel('Copy'), 1500);
  };

  return (
    <button type="button" className={styles.button} onClick={copy} disabled={!text}>
      {label}
    </button>
  );
}
