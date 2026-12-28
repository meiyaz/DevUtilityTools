import ToolPage from '../../../components/core/ToolPage';
import RegexTester from '../../../features/regex/components/RegexTester';

export default function RegexTesterPage() {
  return (
    <ToolPage title="Regex Tester" description="Try a regular expression and see every match and group as you type.">
      <RegexTester />
    </ToolPage>
  );
}
