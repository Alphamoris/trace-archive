export type PersonalInfo = {
  name: string;
  profession: string;
  headline: string;
  summary: string;
  about: string;
  credentialStory: string;
  interests: string[];
  contact: Record<
    | "phone"
    | "email"
    | "github"
    | "linkedin"
    | "calendly"
    | "x"
    | "discord"
    | "telegram"
    | "resume",
    string
  >;
};

export type Education = {
  institution: string;
  logo?: string;
  location: string;
  degree: string;
  date: string;
  subjects: string[];
  certificate?: string;
};

export type Experience = {
  id: string;
  title: string;
  company: string;
  affiliation?: string;
  logo?: string;
  location: string;
  period: string;
  focus: string;
  recognition?: { text: string; url?: string };
  responsibilities: string[];
  technologies: string[];
};

export type Illustration =
  | "signal"
  | "lungs"
  | "pipeline"
  | "cross"
  | "roster"
  | "prompt"
  | "mail"
  | "trend"
  | "postings"
  | "commerce"
  | "cycle";

export type ProjectStory = {
  illustration: Illustration;
  field: string;
  title: string;
  lead: string;
  build: string;
  result: string;
  flow: [string, string, string];
  repository?: true | string;
  demo?: string;
};

export type Project = {
  title: string;
  technologies: string;
  description: string[];
  mainImage: string;
  galleryImages: string[];
  githubLink: string;
  liveLink: string;
};

export type Skills = Record<
  "backendLanguages" | "frameworksAndAPIs" | "cloudServices" | "databasesAndTools",
  string[]
>;

export type Certification = {
  title: string;
  issuer: string;
  level?: string;
  badgeImage: string;
  verificationLink: string;
  year: string;
  issuedDate?: string;
  expirationDate?: string;
  credentialId?: string;
};

export type Frame = {
  src: string;
  alt: string;
  caption: string;
  /** Focal point and optional magnification for the journal print. */
  position?: string;
  zoom?: number;
  project?: string;
};

export type JournalEntry = {
  title: string;
  highlight: string;
  story: string;
  collage?: boolean;
  photos: [Frame, ...Frame[]];
};

export type Achievement = {
  category: "hackathon" | "leadership" | "professional" | "speaking" | "academic" | "sports";
  title: string;
  description: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  date: string;
  metrics: string;
  organization: string;
};
