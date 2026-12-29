import { stampOptions, stampPath } from "@/content/guestbook";

export const limits = { name: 60, email: 254, role: 90, message: 600 } as const;

export type FeedbackSubmission = {
  name: string;
  email: string;
  role: string | null;
  message: string;
  avatar_url: string | null;
};

export function parseFeedback(value: unknown): FeedbackSubmission | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  if (Object.keys(input).some((key) => !["name", "email", "role", "message", "avatar_url"].includes(key))) return null;
  if (typeof input.name !== "string" || typeof input.email !== "string" || typeof input.message !== "string") return null;
  if (input.role != null && typeof input.role !== "string") return null;

  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const message = input.message.trim();
  const role = typeof input.role === "string" ? input.role.trim() : "";
  const avatar = input.avatar_url ?? null;

  if (!name || name.length > limits.name || role.length > limits.role || /\p{Cc}/u.test(name + role)) return null;
  if (email.length > limits.email || !/^[^\s@\p{Cc}]+@[^\s@\p{Cc}]+\.[^\s@\p{Cc}]+$/u.test(email)) return null;
  if (!message || message.length > limits.message || /\p{Cc}/u.test(message.replace(/[\r\n\t]/g, ""))) return null;
  if (avatar !== null && (typeof avatar !== "string" || !stampOptions.some((s) => stampPath(s) === avatar))) return null;

  return { name, email, role: role || null, message, avatar_url: avatar };
}
