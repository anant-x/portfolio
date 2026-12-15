import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora — Now";
export const size = socialImageSize;
export const contentType = "image/png";
export default function Image() {
  return createSocialImage({
    eyebrow: "Now / July 2026",
    title: "A live snapshot, not a polished history.",
    description:
      "What Anant is building, learning, and preparing for right now.",
  });
}
