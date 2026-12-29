"use client";

import { Postmark, PrintArt, prints, type Print } from "./postage";
import { useRef, useState } from "react";
import { Arrow, Plus } from "./marks";

const blank = { author: "", connection: "", note: "" };
const key = "am.guestbook.draft";

export function WriteNote({ email }: { email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(blank);
  const [message, setMessage] = useState("");
  const [print, setPrint] = useState<Print>("gondola");
  const [ready, setReady] = useState(false);
  const body = [draft.note.trim(), "", draft.author.trim(), draft.connection.trim()].join("\n");
  const mailto =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent("Postcard · " + prints[print]) +
    "&body=" +
    encodeURIComponent(body);

  function showForm() {
    try {
      const saved = localStorage.getItem(key);
      if (saved && !draft.author && !draft.connection && !draft.note) {
        const data = JSON.parse(saved);
        if (Object.keys(blank).every((field) => typeof data?.[field] === "string")) {
          setDraft({ author: data.author, connection: data.connection, note: data.note });
          if (Object.hasOwn(prints, data.print)) setPrint(data.print);
          setMessage("Loaded your saved note from this browser.");
        }
      }
    } catch {
      /* The email workflow also works without browser storage. */
    }
    dialog.current?.showModal();
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ ...draft, print }));
      setMessage("Note saved in this browser. It hasn’t been sent.");
    } catch {
      setMessage("Browser storage is unavailable. You can still prepare an email.");
    }
  }

  function clear() {
    try {
      localStorage.removeItem(key);
      setDraft(blank);
      setPrint("gondola");
      setReady(false);
      setMessage("Note cleared.");
    } catch {
      setMessage("Browser storage is unavailable. Your saved note could not be cleared.");
    }
  }

  return (
    <>
      <button className="action" onClick={showForm} aria-haspopup="dialog">
        Write a postcard <Arrow />
      </button>
      <dialog className="letter" aria-labelledby="letter-title" ref={dialog}>
        <div className="subhead meta">
          Alphamoris / Air mail
          <button
            className="dismiss"
            aria-label="Close guestbook"
            onClick={() => dialog.current?.close()}
          >
            <Plus />
          </button>
        </div>
        <h3 id="letter-title">Write a postcard</h3>
        <p>
          What do you remember about working together? Pick a stamp and send your note
          from your email app. I read each one before sharing it here.
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!draft.author.trim() || !draft.connection.trim() || !draft.note.trim()) {
              setMessage("Please fill in your name, connection and note.");
              return;
            }
            setReady(true);
            setMessage("Ready to send from your email app to " + email + ".");
          }}
          onChange={() => {
            setReady(false);
            setMessage("");
          }}
        >
          <div className="stamp-picker" role="group" aria-label="Choose a stamp">
            {(Object.keys(prints) as Print[]).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={item === print}
                onClick={() => {
                  setPrint(item);
                  setMessage("");
                }}
              >
                <PrintArt print={item} />
                <span>{prints[item]}</span>
              </button>
            ))}
          </div>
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
              Save on this device
            </button>
            <button type="button" onClick={clear}>
              Clear note
            </button>
          </div>
          {ready && (
            <figure className="written">
              <div className="preview-stamp">
                <PrintArt print={print} />
                <Postmark />
              </div>
              <blockquote>{draft.note}</blockquote>
              <figcaption>
                {draft.author}
                <br />
                {draft.connection}
              </figcaption>
            </figure>
          )}
          <p role="status">{message}</p>
          {ready ? (
            <a ref={(link) => link?.focus()} href={mailto} className="action">
              Open email app <Arrow />
            </a>
          ) : (
            <button className="action" type="submit">
              Preview postcard <Arrow angle={0} />
            </button>
          )}
        </form>
      </dialog>
    </>
  );
}
