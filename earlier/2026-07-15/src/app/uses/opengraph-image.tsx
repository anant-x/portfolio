import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora — Uses";
export const size = socialImageSize;
export const contentType = "image/png";
export default function Image() {
  return createSocialImage({
    eyebrow: "Uses / Working stack",
    title: "The tools behind the work.",
    description:
      "A practical inventory of the stack used to design, test, and deliver products.",
  });
}
