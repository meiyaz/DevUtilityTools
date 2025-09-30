import styles from '../../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <a href="/docs">Docs</a>
        <a href="/contact">Contact</a>
        <a href="/social">Social</a>
      </div>
      <div className={styles.copy}>&copy; {new Date().getFullYear()} DevTools</div>
    </footer>
  );
}
