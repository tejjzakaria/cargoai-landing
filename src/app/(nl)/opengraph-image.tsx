import { nl } from "@/content/nl";
import { shareImage, shareSize } from "@/lib/share-image";

export const alt = nl.meta.shareAlt;
export const size = shareSize;
export const contentType = "image/png";

export default function ShareImage() {
  return shareImage(nl);
}
