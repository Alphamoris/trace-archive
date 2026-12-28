export const chapters = [
  { id: "experience", title: "Experience" },
  { id: "credentials", title: "Credentials" },
  { id: "beyond-code", title: "Beyond Code" },
  { id: "projects", title: "Projects" },
  { id: "feedback", title: "Feedback" },
  { id: "contact", title: "Contact" },
] as const;

export type Chapter = (typeof chapters)[number]["id"];
