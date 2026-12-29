import content from "@/content/cookies.json";
import { LegalPage } from "@/components/site/LegalPage";

export default function CookiesPage() {
  return <LegalPage content={content} />;
}
