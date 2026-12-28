import ToolPage from '../../components/core/ToolPage';
import Utilities from '../../features/utils/components/Utilities';

export default function UtilitiesPage() {
  return (
    <ToolPage title="Utilities" description="Make UUIDs, convert timestamps and hash text.">
      <Utilities />
    </ToolPage>
  );
}
