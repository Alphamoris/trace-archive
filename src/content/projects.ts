import type { ProjectStory } from "@/model";
import { projects, projectStories } from "../../resumeData";

export type { Illustration } from "@/model";

export const cases = Object.entries<ProjectStory>(projectStories).map(([name, story], index) => {
  const original = projects.find((project) => project.title === name);
  if (!original) throw new Error("Missing project record for " + name);
  return {
    ...story,
    name,
    index,
    stack: original.technologies.replaceAll(" | ", "  /  "),
    repository: story.repository === true ? original.githubLink : story.repository,
  };
});

export type Case = (typeof cases)[number];
