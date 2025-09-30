import Navbar from '../../components/core/Navbar';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';

export default function JsonTools() {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>JSON Tools</h1>
        <p className={styles.description}>Tools for working with JSON data.</p>
      </main>
      <Footer />
    </div>
  );
}
