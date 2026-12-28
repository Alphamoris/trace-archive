import { feedback } from "../../resumeData";

export const entries = feedback.filter(
  (entry) => !entry.previewOnly || process.env.NODE_ENV === "development",
);
