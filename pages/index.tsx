
import Head from 'next/head';
import Navbar from '../components/Navbar';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import styles from '../styles/Home.module.css';
import { FaCode, FaCodepen, FaRegFileCode, FaAlignLeft, FaBolt, FaCheckCircle, FaKey } from 'react-icons/fa';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>DevTools - The Ultimate Developer Toolkit</title>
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
            href="/jwt-debugger"
          />
          <FeatureCard
            icon={FaCode}
            title="JSON Compare"
            description="Compare two JSON objects and highlight the differences."
          />
          <FeatureCard
            icon={FaCodepen}
            title="JSON Tree Viewer"
            description="Visualize your JSON data in a collapsible tree view."
          />
          <FeatureCard
            icon={FaRegFileCode}
            title="JSON Formatter"
            description="Beautify and validate your JSON data with ease."
          />
          <FeatureCard
            icon={FaBolt}
            title="API Testing"
            description="Test your REST and GraphQL APIs with a simple interface."
          />
          <FeatureCard
            icon={FaAlignLeft}
            title="Code Snippets"
            description="Save and organize your favorite code snippets."
          />
          <FeatureCard
            icon={FaCheckCircle}
            title="Regex Tester"
            description="Test and debug your regular expressions in real-time."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
