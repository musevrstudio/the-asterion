import { AudiencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("tr", "institutions");

export default function Page() {
  return <AudiencePage locale="tr" audience="institutions" />;
}
