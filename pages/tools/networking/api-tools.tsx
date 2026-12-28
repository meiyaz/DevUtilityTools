import ToolPage from '../../../components/core/ToolPage';
import ApiTester from '../../../features/api/components/ApiTester';

export default function ApiTesterPage() {
  return (
    <ToolPage title="API Tester" description="Send a request and see the status, headers and response.">
      <ApiTester />
    </ToolPage>
  );
}
