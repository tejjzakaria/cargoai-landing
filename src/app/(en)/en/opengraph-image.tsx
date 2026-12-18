import { en } from "@/content/en";
import { shareImage, shareSize } from "@/lib/share-image";

export const alt = en.meta.shareAlt;
export const size = shareSize;
export const contentType = "image/png";

export default function ShareImage() {
  return shareImage(en);
}
