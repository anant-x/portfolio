import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Anant Arora — Full-stack and AI developer";
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage({
    eyebrow: "Anant Arora / Portfolio",
    title: "Intelligent products, built for real use.",
    description:
      "A living workbench of AI workflows, full-stack systems, and product decisions.",
  });
}
