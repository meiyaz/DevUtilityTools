import ToolPage from '../../../components/core/ToolPage';
import Converter from '../../../features/converter/components/Converter';
import { decodeUrl, encodeUrl } from '../../../lib/tools';

export default function ConverterPage() {
  return (
    <ToolPage title="URL Encoder/Decoder" description="Encode and decode text for use in web addresses.">
      <Converter encode={encodeUrl} decode={decodeUrl} optionLabel="Keep a whole URL’s / ? & and : as they are" sample="name=Tea & snacks" />
    </ToolPage>
  );
}
