
import Navbar from '../../components/core/Navbar';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';

export default function Base64() {
  return (
    <div className={styles.container}>
      <Navbar />
      <main className={styles.main}>
        <h1 className={styles.title}>Base64 Encoder/Decoder</h1>
        <p className={styles.description}>Encode and decode Base64 strings with ease.</p>
      </main>
      <Footer />
    </div>
  );
}
