export { ProjectCard } from "./components/ProjectCard";
export { ProjectShowcaseSection } from "./components/ProjectShowcaseSection";
export { projects } from "./data/projects";
export {
  getAdjacentProjects,
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectSlugs,
  isProjectSlug,
} from "./lib/project-utils";
export type {
  AdjacentProjects,
  EngineeringDecision,
  Project,
  ProjectArchitecture,
  ProjectChallenge,
  ProjectDetails,
  ProjectFeature,
  ProjectImage,
  ProjectLinks,
  ProjectSlug,
} from "./types/project";
