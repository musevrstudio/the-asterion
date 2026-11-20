import { PresencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("tr", "presence");

export default function Page() {
  return <PresencePage locale="tr" />;
}
