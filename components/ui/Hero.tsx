import styles from '../../styles/Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Next-level JSON & API DevTools in your browser</h1>
      <p className={styles.description}>A collection of powerful developer tools to streamline your workflow.</p>
      {/* Optional: Add a live code snippet preview here */}
    </div>
  );
}
