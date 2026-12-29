import content from "@/content/terms.json";
import { LegalPage } from "@/components/site/LegalPage";

export default function TermsPage() {
  return <LegalPage content={content} />;
}
