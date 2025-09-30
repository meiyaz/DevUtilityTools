import Navbar from '../../components/core/Navbar';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';
import Head from 'next/head';
import dynamic from 'next/dynamic';

const JWTDebugger = dynamic(() => import('../../features/jwt-debugger/components/JWTDebugger'), { ssr: false });

export default function JWTDebuggerPage() {
  return (
    <div className={`${styles.container} ${styles.toolPageContainer}`}>
      <Head>
        <title>JWT Debugger - DevTools</title>
        <meta name="description" content="Decode and inspect your JSON Web Tokens." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navbar isToolPage />
      <main className={styles.main}>
        <h1 className={styles.title}>JWT Debugger</h1>
        <p className={styles.description}>Decode and inspect your JSON Web Tokens with ease.</p>
        <JWTDebugger />
      </main>
      <Footer />
    </div>
  );
}
