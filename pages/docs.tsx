import Navbar from '../components/core/Navbar';
import Footer from '../components/core/Footer';
import styles from '../styles/Home.module.css';

export default function Docs() {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Documentation</h1>
        <p className={styles.description}>How to use the DevTools.</p>
      </main>
      <Footer />
    </div>
  );
}
