import { AgoraPage } from "@/components/AgoraPage";
import { agoraMetadata } from "@/lib/seo";

export const metadata = agoraMetadata("en");

export default function Page() {
  return <AgoraPage locale="en" />;
}
