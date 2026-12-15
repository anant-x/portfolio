import { getProject } from "@/data/projects";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const size = socialImageSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return createSocialImage({
    eyebrow: project
      ? `${project.category} / ${project.status}`
      : "Project case study",
    title: project?.title ?? "Project not found",
    description: project?.summary ?? "Anant Arora's product workbench.",
  });
}
