import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = `A project by ${site.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function TwitterImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOgImage({
    title: project?.title ?? site.name,
    subtitle: project?.role ?? "Unity developer & game director",
    keyArt: project ? { slug: project.slug, src: project.keyArt.src } : undefined,
  });
}
