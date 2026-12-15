import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora project directory";
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage({
    eyebrow: "Project directory / 06 builds",
    title: "Products designed, built, and tested.",
    description:
      "Case studies across AI, web applications, sports technology, travel, and automation.",
  });
}
