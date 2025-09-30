import Navbar from '../../components/core/Navbar';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';

export default function ApiTools() {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>API Tools</h1>
        <p className={styles.description}>Tools for testing and interacting with APIs.</p>
      </main>
      <Footer />
    </div>
  );
}
