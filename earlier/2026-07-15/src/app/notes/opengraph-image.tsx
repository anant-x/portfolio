import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora — Working notes";
export const size = socialImageSize;
export const contentType = "image/png";
export default function Image() {
  return createSocialImage({
    eyebrow: "Notes / Working threads",
    title: "Ideas still being worked out.",
    description:
      "Notes on AI product systems, live interaction, and learning through building.",
  });
}
