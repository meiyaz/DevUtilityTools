import Navbar from '../../components/core/Navbar';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';

export default function Utils() {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Utilities</h1>
        <p className={styles.description}>A collection of useful developer utilities.</p>
      </main>
      <Footer />
    </div>
  );
}
