import ToolPage from '../../../components/core/ToolPage';
import Converter from '../../../features/converter/components/Converter';
import { decodeBase64, encodeBase64 } from '../../../lib/tools';

export default function ConverterPage() {
  return (
    <ToolPage title="Base64 Encoder/Decoder" description="Encode and decode Base64 text, including Tamil, emoji and other Unicode.">
      <Converter encode={encodeBase64} decode={decodeBase64} optionLabel="Safe for URLs" sample="Hello, வணக்கம்" />
    </ToolPage>
  );
}
