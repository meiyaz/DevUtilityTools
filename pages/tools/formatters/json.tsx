import ToolPage from '../../../components/core/ToolPage';
import JsonTools from '../../../features/json/components/JsonTools';

export default function JsonToolsPage() {
  return (
    <ToolPage title="JSON Tools" description="Format, check, browse and compare JSON.">
      <JsonTools />
    </ToolPage>
  );
}
