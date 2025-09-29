import Link from 'next/link';
import styles from '../styles/Navbar.module.css';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar({ isToolPage = false }) {
  const navbarClasses = isToolPage
    ? `${styles.navbar} ${styles.toolPageNavbar}`
    : styles.navbar;

  return (
    <nav className={navbarClasses}>
      <div className={styles.logo}>
        <Link href="/">DevTools</Link>
      </div>
      <ul className={styles.navLinks}>
        <li className={styles.navItem}>
          <Link href="/json-formatter">JSON Formatter</Link>
        </li>
        <li className={styles.navItem}>
          <Link href="/jwt-debugger">JWT Debugger</Link>
        </li>
        <li className={styles.navItem}>
          <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer">GitHub</a>
        </li>
      </ul>
      <div className={styles.themeSwitcher}>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
