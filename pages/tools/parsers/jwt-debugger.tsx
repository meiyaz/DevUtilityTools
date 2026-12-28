import ToolPage from '../../../components/core/ToolPage';
import dynamic from 'next/dynamic';

const JWTDebugger = dynamic(() => import('../../../features/jwt-debugger/components/JWTDebugger'), { ssr: false });

export default function JWTDebuggerPage() {
  return (
    <ToolPage title="JWT Debugger" description="Decode and inspect your JSON Web Tokens. The token stays in your browser.">
      <JWTDebugger />
    </ToolPage>
  );
}
