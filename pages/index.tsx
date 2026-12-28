
import Head from 'next/head';
import Navbar from '../components/core/Navbar';
import FeatureCard from '../components/ui/FeatureCard';
import Footer from '../components/core/Footer';
import styles from '../styles/Home.module.css';
import { FaCode, FaCodepen, FaRegFileCode, FaAlignLeft, FaBolt, FaCheckCircle, FaKey, FaExchangeAlt, FaLink } from 'react-icons/fa';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>DevTools - The Ultimate Developer Toolkit</title>
        <meta name="description" content="A collection of powerful developer tools for JSON, API testing, and more." />
      </Head>

      <Navbar />

      <main className={styles.main}>
        <div className={styles.hero}>
          <h1 className={styles.title}>The Ultimate Developer Toolkit</h1>
          <p className={styles.description}>
            A collection of powerful, open-source tools to make your development workflow seamless.
          </p>
        </div>

        <div className={styles.grid}>
          <FeatureCard
            icon={FaKey}
            title="JWT Debugger"
            description="Decode and inspect your JSON Web Tokens."
            href="/tools/parsers/jwt-debugger"
          />
          <FeatureCard
            icon={FaCode}
            title="JSON Compare"
            description="Compare two JSON objects and highlight the differences."
            href="/tools/formatters/json?mode=compare"
          />
          <FeatureCard
            icon={FaCodepen}
            title="JSON Tree Viewer"
            description="Visualize your JSON data in a collapsible tree view."
            href="/tools/formatters/json?mode=tree"
          />
          <FeatureCard
            icon={FaRegFileCode}
            title="JSON Formatter"
            description="Beautify and validate your JSON data with ease."
            href="/tools/formatters/json"
          />
          <FeatureCard
            icon={FaExchangeAlt}
            title="Base64 Encoder/Decoder"
            description="Encode and decode Base64 strings."
            href="/tools/encoders-decoders/base64"
          />
          <FeatureCard
            icon={FaLink}
            title="URL Encoder/Decoder"
            description="Encode and decode URL-safe strings."
            href="/tools/encoders-decoders/url-encoder"
          />
          <FeatureCard
            icon={FaBolt}
            title="API Testing"
            description="Test your REST APIs with a simple interface."
            href="/tools/networking/api-tools"
          />
          <FeatureCard
            icon={FaAlignLeft}
            title="Code Snippets"
            description="Save and organize your favorite code snippets."
            href="/tools/snippets"
          />
          <FeatureCard
            icon={FaCheckCircle}
            title="Regex Tester"
            description="Test and debug your regular expressions in real-time."
            href="/tools/testers/regex"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
