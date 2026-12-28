
import Link from 'next/link';
import styles from '../../styles/Navbar.module.css';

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
          <div className={styles.dropdown}>
            <button className={styles.dropbtn}>Tools</button>
            <div className={styles.dropdownContent}>
              <Link href="/tools/encoders-decoders/base64">Base64 Encoder/Decoder</Link>
              <Link href="/tools/encoders-decoders/url-encoder">URL Encoder/Decoder</Link>
              <Link href="/tools/formatters/json">JSON Tools</Link>
              <Link href="/tools/parsers/jwt-debugger">JWT Debugger</Link>
              <Link href="/tools/networking/api-tools">API Tester</Link>
              <Link href="/tools/testers/regex">Regex Tester</Link>
              <Link href="/tools/snippets">Code Snippets</Link>
              <Link href="/tools/utils">Utilities</Link>
            </div>
          </div>
        </li>
        <li className={styles.navItem}>
          <Link href="/docs">Docs</Link>
        </li>
        <li className={styles.navItem}>
          <a href="https://github.com/meiyaz/DevUtilityTools" target="_blank" rel="noopener noreferrer">GitHub</a>
        </li>
      </ul>
    </nav>
  );
}
