export type PersonalInfo = {
  name: string;
  profession: string;
  headline: string;
  summary: string;
  about: string;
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
  location: string;
  degree: string;
  date: string;
  subjects: string[];
  certificate?: string;
};

export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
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
