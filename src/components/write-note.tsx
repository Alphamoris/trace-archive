"use client";

import { Correspondence } from "./correspondence";
import { useRef, useState } from "react";
import { Arrow, Plus } from "./marks";

const blank = { author: "", connection: "", note: "" };
const key = "am.guestbook.draft";

export function WriteNote({ email }: { email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const body = [draft.note.trim(), "", draft.author.trim(), draft.connection.trim()].join("\n");
  const mailto =
    "mailto:" + email + "?subject=Trace%20Archive%20guestbook&body=" + encodeURIComponent(body);

  function showForm() {
    try {
      const saved = localStorage.getItem(key);
      if (saved && !draft.author && !draft.connection && !draft.note) {
        const data = JSON.parse(saved);
        if (Object.keys(blank).every((field) => typeof data?.[field] === "string")) {
          setDraft(data);
          setMessage("Loaded your saved draft from this browser.");
        }
      }
    } catch {
      /* The email workflow also works without browser storage. */
    }
    dialog.current?.showModal();
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(draft));
      setMessage("Draft saved in this browser. It hasn’t been sent.");
    } catch {
      setMessage("Browser storage is unavailable. You can still prepare an email.");
    }
  }

  function clear() {
    try {
      localStorage.removeItem(key);
      setDraft(blank);
      setReady(false);
      setMessage("Draft cleared.");
    } catch {
      setMessage("Browser storage is unavailable. Your saved draft could not be cleared.");
    }
  }

  return (
    <>
      <button className="action" onClick={showForm} aria-haspopup="dialog">
        Sign the guestbook <Arrow />
      </button>
      <dialog className="letter" aria-labelledby="letter-title" ref={dialog}>
        <div className="subhead meta">
          Professional guestbook
          <button
            className="dismiss"
            aria-label="Close guestbook"
            onClick={() => dialog.current?.close()}
          >
            <Plus />
          </button>
        </div>
        <h3 id="letter-title">Leave a note.</h3>
        <p>
          I read every note before publishing. Please share only details you’re happy to see here.
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.author.trim() || !draft.connection.trim() || !draft.note.trim()) {
              setMessage("Please fill in your name, connection and note.");
              return;
            }
            setReady(true);
            setMessage("Ready for review. Send the draft from your email app to " + email + ".");
          }}
          onChange={() => {
            setReady(false);
            setMessage("");
          }}
        >
          <label>
            Your name
            <input
              required
              autoComplete="name"
              maxLength={60}
              value={draft.author}
              onChange={(e) => setDraft({ ...draft, author: e.target.value })}
            />
          </label>
          <label>
            How we worked together
            <input
              required
              maxLength={90}
              value={draft.connection}
              onChange={(e) => setDraft({ ...draft, connection: e.target.value })}
            />
          </label>
          <label>
            Your note <span>{draft.note.length} / 600</span>
            <textarea
              required
              maxLength={600}
              rows={4}
              value={draft.note}
              onChange={(e) => setDraft({ ...draft, note: e.target.value })}
            />
          </label>
          <div className="draft-buttons">
            <button type="button" onClick={save}>
              Save draft locally
            </button>
            <button type="button" onClick={clear}>
              Clear draft
            </button>
          </div>
          {ready && (
            <Correspondence
              author={draft.author}
              connection={draft.connection}
              message={draft.note}
            />
          )}
          <p role="status">{message}</p>
          {ready ? (
            <a ref={(link) => link?.focus()} href={mailto} className="action">
              Open email app <Arrow />
            </a>
          ) : (
            <button className="action" type="submit">
              Prepare email <Arrow angle={0} />
            </button>
          )}
        </form>
      </dialog>
    </>
  );
}
