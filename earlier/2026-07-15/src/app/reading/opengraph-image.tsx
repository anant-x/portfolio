import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora — Reading";
export const size = socialImageSize;
export const contentType = "image/png";
export default function Image() {
  return createSocialImage({
    eyebrow: "Reading / Open queue",
    title: "Ideas worth understanding deeply.",
    description:
      "An honest reading queue across systems, product design, mathematics, and AI.",
  });
}
