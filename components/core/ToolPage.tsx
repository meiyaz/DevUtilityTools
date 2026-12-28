import { ReactNode } from 'react';
import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from '../../styles/Home.module.css';

interface ToolPageProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function ToolPage({ title, description, children }: ToolPageProps) {
  return (
    <div className={`${styles.container} ${styles.toolPageContainer}`}>
      <Head>
        <title>{`${title} - DevTools`}</title>
        <meta name="description" content={description} />
      </Head>
      <Navbar isToolPage />
      <main className={styles.main}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        {children}
      </main>
      <Footer />
    </div>
  );
}
