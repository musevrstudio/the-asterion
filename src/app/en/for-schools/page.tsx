import { AudiencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "learning");

export default function Page() {
  return <AudiencePage locale="en" audience="learning" />;
}
