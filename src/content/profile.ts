import { experienceDrafts, type RoleNotes } from "./experience-drafts";
import {
  personalInfo,
  education,
  achievements,
  experience,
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

const accounts: Record<string, RoleNotes> = {
  LUMAQI: {
    points: [
      "Built chatbots and connected the team’s customer records to its online store.",
      "Tuned database queries to retrieve customer data 30% faster.",
    ],
  },
  "YAL.AI": {
    points: [
      "Developed interactive pages and 3D animations that increased engagement by 25%.",
      "Reworked how the application shared data between pages, improving speed by 30%.",
    ],
  },
  INGENIOUS: {
    points: [
      "Founded a community of over 500 students and working professionals.",
      "Organized 15 technical events and mentored more than 100 developers.",
    ],
  },
};

export const roles = experience.map(({ company, title, period, location }) => {
  const name = company.split(" - ")[0];
  const notes = experienceDrafts[name] ?? accounts[name];
  return {
    company: name,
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
    points: notes?.points ?? [],
  };
});
