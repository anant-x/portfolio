import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "About Anant Arora";
export const size = socialImageSize;
export const contentType = "image/png";
export default function Image() {
  return createSocialImage({
    eyebrow: "About / Builder profile",
    title: "Curiosity, systems, and useful technology.",
    description:
      "The path, principles, and questions behind Anant Arora's work.",
  });
}
