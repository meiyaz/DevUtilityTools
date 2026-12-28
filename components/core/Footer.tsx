import Link from 'next/link';
import styles from '../../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <Link href="/docs">Docs</Link>
        <a href="https://github.com/meiyaz/DevUtilityTools">GitHub</a>
      </div>
      <div className={styles.copy}>&copy; {new Date().getFullYear()} DevTools</div>
    </footer>
  );
}
