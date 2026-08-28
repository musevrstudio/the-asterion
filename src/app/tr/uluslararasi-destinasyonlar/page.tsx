import { AudiencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("tr", "destinations");

export default function Page() {
  return <AudiencePage locale="tr" audience="destinations" />;
}
