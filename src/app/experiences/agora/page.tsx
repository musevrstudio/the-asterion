import { permanentRedirect } from "next/navigation";
import { routePaths } from "@/content/navigation";

export default function Page() {
  permanentRedirect(routePaths.en.agora);
}
