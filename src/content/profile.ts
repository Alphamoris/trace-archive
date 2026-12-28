import {
  personalInfo,
  education,
  achievements,
  experience,
  skills,
  certifications,
} from "../../resumeData";

const { email, linkedin, calendly, github, telegram, x } = personalInfo.contact;
export const profile = {
  name: personalInfo.name,
  email,
  calendly,
  interests: personalInfo.interests,
  channels: { GitHub: github, LinkedIn: linkedin, X: x.replace("/@", "/"), Telegram: telegram },
};
export { education, achievements };

// Re-enable this source after replacing its inaccessible Drive link.
const unavailable = new Set(["YX6L33Q06LMV"]);
export const credentials = certifications.map(
  ({ title, issuer, year, issuedDate, expirationDate, credentialId, verificationLink }) => ({
    title,
    issuer,
    year,
    issuedDate,
    expirationDate,
    href: unavailable.has(credentialId ?? "") ? undefined : verificationLink,
  }),
);
export type CredentialRecord = (typeof credentials)[number];

const accounts: Record<string, string> = {
  LUMAQI:
    "I built Python chatbots and brought Shopify into the CRM. We saw a 30% increase in sales. Tuning MongoDB and Redis queries cut retrieval time by 30%. I also built JWT authentication for over 2,000 concurrent users and mentored other interns.",
  "YAL.AI":
    "I worked on Next.js applications with a cross-functional team. My work ranged from managing state with Redux to choreographing 3D and interface motion. We reported a 30% speed improvement and a 25% lift in engagement.",
  INGENIOUS:
    "I founded a community of over 500 students and professionals, coordinated more than 15 events and mentored over 100 developers. We also worked with companies to connect students with internships.",
};

export const roles = experience.map(({ company, title, period, technologies, location }) => ({
  company: company.split(" - ")[0],
  role: title.split(" | ")[0],
  location: location.replace(" | ", " / "),
  period:
    company === "INGENIOUS"
      ? "Present"
      : period
          .trim()
          .replace("Present | 2026", "2026 · Present")
          .replace(" | ", " ")
          .replace("-", "–"),
  account: accounts[company],
  stack: accounts[company] ? technologies : [],
}));

export const toolkit = [
  ["Languages & runtimes", skills.backendLanguages],
  ["Frameworks & APIs", skills.frameworksAndAPIs],
  ["Cloud & deployment", skills.cloudServices],
  ["Data & tooling", skills.databasesAndTools],
] as const;
