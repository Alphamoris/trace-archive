import { useEffect, useRef, useState, type FormEvent } from "react";
import { prints, stampOptions, stampPath, type Print, type PublicNote } from "@/content/guestbook";
import { limits, parseFeedback } from "@/lib/feedback-input";
import { Arrow, Plus } from "./marks";
import { PostalFlight, PrintArt } from "./postage";

const blank = { author: "", connection: "", note: "" };
const key = "am.guestbook.draft";

function composeEmail(recipient: string, print: Print, draft: typeof blank) {
  const subject = "Postcard · " + prints[print];
  const body = [draft.note, "", draft.author, draft.connection].join("\n").trim();
  return "mailto:" + recipient + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

type WriteNoteProps = {
  email: string;
  onSent: (copy: PublicNote, reveal: boolean) => void;
};

export function WriteNote({ email, onSent }: WriteNoteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const inFlight = useRef(false);
  const [draft, setDraft] = useState(blank);
  const [address, setAddress] = useState("");
  const [print, setPrint] = useState<Print>("gondola");
  const [sent, setSent] = useState<PublicNote | null>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [failure, setFailure] = useState<"invalid" | "limited" | "unavailable" | null>(null);

  useEffect(() => {
    const panel = dialog.current;
    if (!sent || !panel?.open) return;
    panel.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(() => panel.close(), 1600);
    return () => window.clearTimeout(timer);
  }, [sent]);

  function finish() {
    if (!sent) return;
    onSent(sent, true);
    setSent(null);
  }

  function showForm() {
    try {
      const saved = localStorage.getItem(key);
      if (saved && !draft.author && !draft.connection && !draft.note) {
        const data = JSON.parse(saved);
        if (Object.keys(blank).every((field) => typeof data?.[field] === "string")) {
          setDraft({ author: data.author, connection: data.connection, note: data.note });
          if (stampOptions.includes(data.print)) setPrint(data.print);
          setStatus("Your saved draft is here.");
        }
      }
    } catch {
      // Browser storage is optional.
    }
    dialog.current?.showModal();
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ ...draft, print }));
      setStatus("Draft saved on this device without your email.");
    } catch {
      setStatus("This browser can’t save a draft. You can still send your postcard.");
    }
  }

  function resetDraft() {
    setDraft(blank);
    setAddress("");
    setPrint("gondola");
    setStatus("");
    setFailure(null);
    try {
      localStorage.removeItem(key);
    } catch {
      setStatus("This browser couldn’t remove the saved draft.");
    }
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const note = parseFeedback({
      name: draft.author, email: address, role: draft.connection,
      message: draft.note, avatar_url: stampPath(print),
    });
    if (!note) {
      setStatus("Check your name, email address and note. Blank spaces alone won’t work.");
      return;
    }
    inFlight.current = true;
    setSending(true);
    setStatus("");
    setFailure(null);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(note),
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 201) {
        // Keep the sender’s copy separate from the private submission.
        const copy: PublicNote = {
          id: "sent-" + Date.now(),
          created_at: new Date().toISOString(),
          name: note.name,
          role: note.role,
          message: note.message,
          avatar_url: note.avatar_url,
        };
        resetDraft();
        const open = !!dialog.current?.open;
        if (open && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setSent(copy);
        } else {
          dialog.current?.close();
          onSent(copy, open);
        }
      } else if (response.status === 429) {
        setFailure("limited");
      } else if (response.status === 400 || response.status === 413) {
        setFailure("invalid");
      } else {
        setFailure("unavailable");
      }
    } catch {
      setFailure("unavailable");
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <>
      <button type="button" className="action" onClick={showForm} aria-haspopup="dialog">
        Write a postcard <Arrow />
      </button>
      <dialog className="letter" aria-labelledby="letter-title" ref={dialog} onClose={finish}>
        <div className="subhead meta">
          Alphamoris / Air mail
          <button type="button" className="dismiss" aria-label="Close postcard" onClick={() => dialog.current?.close()}>
            <Plus />
          </button>
        </div>
        <h3 id="letter-title" ref={heading} tabIndex={-1}>{sent ? "Postcard sent" : "Write a postcard"}</h3>
        {sent ? (
          <>
            <p>Thank you for writing. Here’s your copy.</p>
            <PostalFlight />
          </>
        ) : (
          <form onSubmit={send} onChange={() => { setStatus(""); setFailure(null); }}>
            <p>Pick a stamp and tell me about a moment you remember from working together.</p>
            <fieldset disabled={sending}>
              <div className="stamp-picker" role="group" aria-label="Choose a stamp">
                {stampOptions.map((item) => (
                  <button key={item} type="button" aria-pressed={item === print}
                    onClick={() => { setPrint(item); setStatus(""); }}>
                    <PrintArt print={item} />
                    <span>{prints[item]}</span>
                  </button>
                ))}
              </div>
              <div className="sender-fields">
                <label>
                  Your name
                  <input name="name" required autoComplete="name" maxLength={limits.name}
                    value={draft.author} onChange={(e) => setDraft({ ...draft, author: e.target.value })} />
                </label>
                <label>
                  Email <span>Private</span>
                  <input type="email" name="email" required autoComplete="email" maxLength={limits.email}
                    autoCapitalize="none" spellCheck={false} value={address} onChange={(e) => setAddress(e.target.value)} />
                </label>
              </div>
              <label>
                Role or connection <span>Optional</span>
                <input name="role" maxLength={limits.role} placeholder="e.g. Manager at xyz"
                  value={draft.connection} onChange={(e) => setDraft({ ...draft, connection: e.target.value })} />
              </label>
              <label>
                Your note <span>{draft.note.length} / {limits.message}</span>
                <textarea name="message" required maxLength={limits.message} rows={3}
                  value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
              </label>
              <p className="letter-consent">
                By sending, you agree I can share your note, name and role here after review.
                Your email stays off the postcard.
              </p>
              <p className="letter-status" role="status">
                {sending ? <span className="sr-only">Sending your postcard…</span> : status}
              </p>
              {failure && (
                <p role="alert" className="letter-error">
                  {failure === "limited" && "You’ve reached the hourly limit. Please try again in an hour."}
                  {failure === "invalid" && "Check your name, email address and note before sending."}
                  {failure === "unavailable" && (
                    <>
                      I couldn’t confirm delivery. Your note is still here. Try again or{" "}
                      <a href={composeEmail(email, print, draft)}>send it by email</a>.
                    </>
                  )}
                </p>
              )}
              <div className="letter-actions">
                <div className="draft-buttons">
                  <button type="button" onClick={save}>Save draft</button>
                  <button type="button" onClick={resetDraft}>Clear note</button>
                </div>
                <button className="action" type="submit">
                  {sending ? "Sending…" : failure === "unavailable" ? "Try again" : "Send postcard"}
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 22 22" fill="none"
                    stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
                    <path d="M2 9 20 2l-6 18-4-8-8-3ZM10 12 20 2" />
                  </svg>
                </button>
              </div>
            </fieldset>
          </form>
        )}
      </dialog>
    </>
  );
}
