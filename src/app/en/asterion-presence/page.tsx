import { PresencePage } from "@/components/IndexPages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "presence");

export default function Page() {
  return <PresencePage locale="en" />;
}
