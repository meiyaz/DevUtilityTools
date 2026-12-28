import Link from 'next/link';
import ToolPage from '../components/core/ToolPage';
import styles from '../styles/Tool.module.css';

const TOOLS = [
  ['/tools/parsers/jwt-debugger', 'JWT Debugger', 'Paste a token to read its header and payload. It does not check the signature.'],
  ['/tools/formatters/json', 'JSON Tools', 'Format shows the first error with its line and column. Tree lets you open and close parts. Compare lists what was added, removed or changed.'],
  ['/tools/encoders-decoders/base64', 'Base64', 'Works with any language. Decode also accepts the URL-safe kind.'],
  ['/tools/encoders-decoders/url-encoder', 'URL Encoder', 'Use it on one value, or tick the box to encode a whole address.'],
  ['/tools/networking/api-tools', 'API Tester', 'Sends the request from your browser, so the server must allow other websites (CORS). For your own API on localhost, allow this site in its CORS settings.'],
  ['/tools/testers/regex', 'Regex Tester', 'Uses JavaScript rules. Patterns that run longer than 2 seconds are stopped.'],
  ['/tools/snippets', 'Code Snippets', 'Saved in this browser only.'],
  ['/tools/utils', 'Utilities', 'UUIDs, Unix time and SHA hashes.'],
];

export default function Docs() {
  return (
    <ToolPage title="Documentation" description="What each tool does. Everything runs in your browser.">
      <dl className={styles.docs}>
        {TOOLS.map(([href, name, text]) => (
          <div key={href}>
            <dt><Link href={href}>{name}</Link></dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </ToolPage>
  );
}
