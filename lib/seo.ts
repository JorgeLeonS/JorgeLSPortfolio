import { site } from "@/content/site";
import type { Project } from "@/content/types";
import { plain } from "./text";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

const PERSON_ID = `${site.url}/#person`;

/** schema.org Person, on every page. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: site.jobTitle,
    description: site.description,
    url: site.url,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressCountry: site.country,
    },
    worksFor: { "@type": "Organization", name: site.studio.name },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Tecnológico de Monterrey" },
      { "@type": "EducationalOrganization", name: "Vancouver Film School" },
    ],
    knowsAbout: [
      "Unity",
      "C#",
      "Gameplay programming",
      "Multiplayer (Photon Fusion, PlayFab)",
      "Virtual reality (Meta Quest, Pico)",
      "Unreal Engine",
      "Generative AI pipelines",
    ],
    sameAs: [site.social.linkedin, site.social.github],
  };
}

/** schema.org description of a project page. */
export function projectJsonLd(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const image = project.keyArt.src.startsWith("http")
    ? project.keyArt.src
    : absoluteUrl(project.keyArt.src);
  if (project.slug === "other-projects") {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: project.title,
      description: plain(project.pitch),
      url,
      image,
      author: { "@id": PERSON_ID },
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: project.title,
    description: plain(project.pitch),
    url,
    image,
    gamePlatform: project.platforms,
    creator: project.studio ? { "@type": "Organization", name: project.studio } : undefined,
    contributor: { "@type": "Person", "@id": PERSON_ID, name: site.name, jobTitle: project.role },
    sameAs: project.links.filter((l) => l.kind !== "github").map((l) => l.href),
  };
}
