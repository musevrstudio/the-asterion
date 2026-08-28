import { AudiencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "institutions");

export default function Page() {
  return <AudiencePage locale="en" audience="institutions" />;
}
