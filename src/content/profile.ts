import {
  personalInfo,
  education,
  experience,
  certifications,
} from "../../resumeData";

const { email, linkedin, calendly, github, telegram, x } = personalInfo.contact;
export const profile = {
  name: personalInfo.name,
  profession: personalInfo.profession,
  headline: personalInfo.headline,
  summary: personalInfo.summary,
  about: personalInfo.about,
  credentialStory: personalInfo.credentialStory,
  email,
  calendly,
  interests: personalInfo.interests,
  channels: { GitHub: github, LinkedIn: linkedin, X: x.replace("/@", "/"), Telegram: telegram },
};
export { education };

// Re-enable this source after replacing its inaccessible Drive link.
const unavailable = new Set(["YX6L33Q06LMV"]);
export const credentials = certifications.map(
  ({ title, issuer, badgeImage, year, issuedDate, expirationDate, credentialId, verificationLink }) => ({
    title,
    issuer,
    badgeImage,
    year,
    issuedDate,
    expirationDate,
    href: unavailable.has(credentialId ?? "") ? undefined : verificationLink,
  }),
);
export type CredentialRecord = (typeof credentials)[number];

export { experience as roles };
