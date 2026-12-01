import type { Project } from "../types";
import { chronostrike } from "./chronostrike";
import { cyberAttack } from "./cyber-attack";
import { otherProjects } from "./other-projects";
import { pok } from "./pok";
import { shadowChambers } from "./shadow-chambers";
import { swarm2 } from "./swarm-2";
import { visionsOfYesterday } from "./visions-of-yesterday";

/** Display order on the site (newest first). To add a project, create a file here and add it to this list. */
export const projects: Project[] = [
  pok,
  shadowChambers,
  chronostrike,
  swarm2,
  visionsOfYesterday,
  cyberAttack,
  otherProjects,
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** The project after this one, wrapping to the first (the "next level"). */
export function nextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length]!;
}
