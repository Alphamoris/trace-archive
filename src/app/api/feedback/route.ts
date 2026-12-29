import { stampFor, stampPath, type GuestbookPage, type PublicNote } from "@/content/guestbook";
import { parseFeedback } from "@/lib/feedback-input";
import { feedback } from "../../../../resumeData";
import { feedbackRequest } from "@/lib/supabase-server";

function reply(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}

export async function GET(request: Request) {
  const input = new URL(request.url).searchParams;
  const limit = Number(input.get("limit") ?? 20);
  const offset = Number(input.get("offset") ?? 0);
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 50 || !Number.isSafeInteger(offset) || offset < 0 || offset > 10000) {
    return reply({ error: "Invalid pagination" }, 400);
  }
  try {
    const response = await feedbackRequest({
      select: "id,created_at,name,role,message,avatar_url",
      published: "eq.true",
      order: "featured.desc,priority.desc,created_at.desc,id.desc",
      limit: String(limit + 1),
      offset: String(offset),
    });
    if (!response.ok) throw new Error("Database read failed");
    const rows: PublicNote[] = await response.json();
    const entries = rows.slice(0, limit).map(({ id, created_at, name, role, message, avatar_url }, index) => {
      // Local metadata can link an approved note to its employer, never supply its text.
      const reference = feedback.find((entry) =>
        !entry.previewOnly && entry.author === name && entry.connection === role &&
        entry.date === created_at.slice(0, 10),
      );
      const avatar = stampPath(stampFor(avatar_url, offset + index));
      return { id, created_at, name, role, message, avatar_url: avatar, roleId: reference?.roleId };
    });
    return reply({
      entries, hasMore: rows.length > limit && offset + limit <= 10000,
    } satisfies GuestbookPage);
  } catch {
    return reply({ error: "Feedback is temporarily unavailable" }, 503);
  }
}

export async function POST(request: Request) {
  // Browsers may submit only from the portfolio origin. Non-browser clients may omit Origin.
  const origin = request.headers.get("origin");
  const target = new URL(request.url);
  // Next.js may normalize the URL hostname to localhost in development.
  // Host retains the address the browser actually requested.
  const host = request.headers.get("host") ?? target.host;
  if (origin && origin !== target.protocol + "//" + host) return reply({ error: "Origin not allowed" }, 403);
  if (request.headers.get("sec-fetch-site") === "cross-site") return reply({ error: "Origin not allowed" }, 403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply({ error: "Expected application/json" }, 415);
  }
  // Bound actual bytes, including requests without Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return reply({ error: "Request body required" }, 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  let value: unknown;
  try {
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      size += chunk.byteLength;
      if (size > 8192) {
        await reader.cancel();
        return reply({ error: "Request too large" }, 413);
      }
      chunks.push(chunk);
    }
    value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply({ error: "Invalid JSON" }, 400);
  } finally {
    reader.releaseLock();
  }
  const submission = parseFeedback(value);
  if (!submission) return reply({ error: "Provide a name (1–60), valid email, optional role (up to 90), and message (1–600 characters)" }, 400);
  try {
    // Basic per-sender limit. All submissions still require manual approval.
    const recent = await feedbackRequest({
      select: "id",
      email: "eq." + submission.email,
      created_at: "gte." + new Date(Date.now() - 3600000).toISOString(),
      limit: "3",
    });
    if (!recent.ok) throw new Error("Feedback check failed");
    if ((await recent.json()).length >= 3) {
      return reply({ error: "Please wait before submitting another note" }, 429);
    }

    const saved = await feedbackRequest({}, {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ ...submission, published: false, featured: false, priority: 0 }),
    });
    if (!saved.ok) throw new Error("Database write failed");
    return reply({ message: "Your note has been received for review" }, 201);
  } catch {
    return reply({ error: "Your note could not be saved. Please try again later" }, 503);
  }
}
