
import Head from 'next/head';
import Navbar from '../../components/core/Navbar';
import FeatureCard from '../../components/ui/FeatureCard';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';
import { FaKey, FaCode, FaCodepen, FaRegFileCode, FaBolt } from 'react-icons/fa';

export default function Tools() {
  return (
    <div className={styles.container}>
        <Head>
            <title>Tools - DevTools</title>
            <meta name="description" content="A collection of powerful developer tools for JSON, API testing, and more." />
            <link rel="icon" href="/favicon.ico" />
        </Head>

        <Navbar />

        <main className={styles.main}>
            <div className={styles.grid}>
                <FeatureCard
                    icon={FaKey}
                    title="JWT Debugger"
                    description="Decode and inspect your JSON Web Tokens."
                    href="/tools/jwt-debugger"
                />
                <FeatureCard
                    icon={FaCode}
                    title="JSON Tools"
                    description="Tools for working with JSON data."
                    href="/tools/json"
                />
                <FeatureCard
                    icon={FaBolt}
                    title="API Tools"
                    description="Tools for testing and interacting with APIs."
                    href="/tools/api-tools"
                />
                <FeatureCard
                    icon={FaCodepen}
                    title="Utilities"
                    description="A collection of useful developer utilities."
                    href="/tools/utils"
                />
            </div>
        </main>

        <Footer />
    </div>
  );
}
