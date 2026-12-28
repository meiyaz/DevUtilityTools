
import Head from 'next/head';
import Navbar from '../../components/core/Navbar';
import FeatureCard from '../../components/ui/FeatureCard';
import Footer from '../../components/core/Footer';
import styles from '../../styles/Home.module.css';
import { FaKey, FaCode, FaCodepen, FaBolt, FaExchangeAlt, FaLink, FaCheckCircle, FaAlignLeft } from 'react-icons/fa';

export default function Tools() {
  return (
    <div className={styles.container}>
        <Head>
            <title>Tools - DevTools</title>
            <meta name="description" content="A collection of powerful developer tools for JSON, API testing, and more." />
        </Head>

        <Navbar />

        <main className={styles.main}>
            <div className={styles.grid}>
                <FeatureCard
                    icon={FaKey}
                    title="JWT Debugger"
                    description="Decode and inspect your JSON Web Tokens."
                    href="/tools/parsers/jwt-debugger"
                />
                <FeatureCard
                    icon={FaCode}
                    title="JSON Tools"
                    description="Tools for working with JSON data."
                    href="/tools/formatters/json"
                />
                <FeatureCard
                    icon={FaBolt}
                    title="API Tools"
                    description="Tools for testing and interacting with APIs."
                    href="/tools/networking/api-tools"
                />
                <FeatureCard
                    icon={FaExchangeAlt}
                    title="Base64"
                    description="Encode and decode Base64 strings."
                    href="/tools/encoders-decoders/base64"
                />
                <FeatureCard
                    icon={FaLink}
                    title="URL Encoder"
                    description="Encode and decode URL-safe strings."
                    href="/tools/encoders-decoders/url-encoder"
                />
                <FeatureCard
                    icon={FaCheckCircle}
                    title="Regex Tester"
                    description="Test your regular expressions in real-time."
                    href="/tools/testers/regex"
                />
                <FeatureCard
                    icon={FaAlignLeft}
                    title="Code Snippets"
                    description="Save and find your code snippets."
                    href="/tools/snippets"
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
