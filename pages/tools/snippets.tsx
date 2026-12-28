import ToolPage from '../../components/core/ToolPage';
import Snippets from '../../features/snippets/components/Snippets';

export default function SnippetsPage() {
  return (
    <ToolPage title="Code Snippets" description="Save, find and copy your favourite code snippets.">
      <Snippets />
    </ToolPage>
  );
}
