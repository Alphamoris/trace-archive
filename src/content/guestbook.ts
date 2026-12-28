export type Entry = {
  author: string;
  connection: string;
  excerpt: string;
  date: string;
  source?: string;
  roleId?: string;
};

// Only approved public fields belong here. Drafts never enter this collection.
export const entries: readonly Entry[] = [
  {
    author: "Shivam",
    roleId: "brihat",
    connection: "Brihat Infotech, Manager",
    date: "2026-08-30",
    excerpt:
      "His ability to connect business goals with software architecture is a standout strength, making him a highly dependable and promising professional.",
    source: "https://alphamoris.dev/#guestbook",
  },
];
