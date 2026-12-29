"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { postDate, prints, stampFor, stampPath, type GuestbookPage, type Print, type PublicNote } from "@/content/guestbook";
import { Postmark, PrintArt } from "./postage";
import { Arrow } from "./marks";
import { usePageTurn } from "./use-page-turn";
import { WriteNote } from "./write-note";

type DiaryEntry = PublicNote & { personal?: boolean };
const number = (index: number) => String(index).padStart(2, "0");

function DownloadPostcard({ note }: { note: PublicNote }) {
  const [url, setUrl] = useState<string | null>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    let objectUrl = "";
    async function prepare() {
      try {
        const { postcardImage } = await import("@/lib/postcard-image");
        if (!active) return;
        const image = await postcardImage(note);
        if (!active) return;
        objectUrl = URL.createObjectURL(image);
        setUrl(objectUrl);
      } catch {
        if (active) setUrl(null);
      }
    }
    void prepare();
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [note, attempt]);

  if (url === null) {
    return (
      <button type="button" className="mail-retry" onClick={() => { setUrl(undefined); setAttempt(attempt + 1); }}>
        Retry download
      </button>
    );
  }
  if (!url) return <span role="status">Preparing your copy…</span>;
  return (
    <a href={url} download={"alphamoris-postcard-" + note.created_at.slice(0, 10) + ".png"}>
      Download postcard
      <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M10 1v12m-5-5 5 5 5-5M2 13v5h16v-5" />
      </svg>
    </a>
  );
}

function TapedPrint({ stamp }: { stamp: Print }) {
  return (
    <>
      <i className="print-tape" aria-hidden="true" />
      <PrintArt print={stamp} />
      <span className="meta">
        {prints[stamp]} <i className="slashes" />
      </span>
    </>
  );
}

export function Correspondence({ email }: { email: string }) {
  const box = useRef<HTMLDivElement>(null);
  const receipt = useRef<HTMLDivElement>(null);
  const revealCopy = useRef(false);
  const turnAfterLoad = useRef(false);
  const [album, setAlbum] = useState({
    entries: [] as DiaryEntry[], index: 0, nextOffset: 0, hasMore: false,
  });
  const { entries, index, hasMore, nextOffset } = album;
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [request, setRequest] = useState({ offset: 0 });
  const current = entries[index];
  const gallery = entries.length > 1 || hasMore;
  const busy = status === "loading";

  const nextPage = useCallback(() => {
    turnAfterLoad.current = nextOffset > 0;
    setStatus("loading");
    setRequest({ offset: nextOffset });
  }, [nextOffset]);

  const commit = useCallback((target: number) => {
    setStatus("ready");
    setAlbum((previous) => ({ ...previous, index: target }));
  }, []);
  const { book, turn, handlers, move, reset } = usePageTurn({
    index, count: entries.length, busy, hasMore, loadMore: nextPage, commit,
  });

  // Warm just the adjacent prints once the guestbook has loaded near the viewport.
  useEffect(() => {
    if (entries.length < 2) return;
    const adjacent = [(index + 1) % entries.length, (index + entries.length - 1) % entries.length];
    const stamps = new Set(adjacent.map((i) => stampFor(entries[i].avatar_url, i)));
    stamps.delete(stampFor(entries[index].avatar_url, index));
    for (const stamp of stamps) {
      const image = new Image();
      image.decoding = "async";
      image.src = stampPath(stamp);
    }
  }, [entries, index]);

  // Complete a turn across a batch boundary only once the next note is available.
  useEffect(() => {
    if (status !== "ready" || !turnAfterLoad.current) return;
    const frame = requestAnimationFrame(() => {
      turnAfterLoad.current = false;
      move(1);
    });
    return () => cancelAnimationFrame(frame);
  }, [move, status]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        const response = await fetch("/api/feedback?offset=" + request.offset, { signal, cache: "no-store" });
        if (!response.ok) throw new Error();
        const page: GuestbookPage = await response.json();
        if (signal.aborted) return;
        setAlbum((previous) => {
          const seen = new Set(previous.entries.map((entry) => entry.id));
          const added = page.entries.filter((entry) => !seen.has(entry.id));
          return {
            entries: [...previous.entries, ...added],
            index: previous.index,
            nextOffset: request.offset + page.entries.length,
            hasMore: page.hasMore,
          };
        });
        setStatus("ready");
      } catch {
        if (!signal.aborted) setStatus("error");
      }
    }

    // Keep the first request off the critical path for the landscape.
    let observer: IntersectionObserver | undefined;
    if (box.current && !request.offset && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        void load();
      }, { rootMargin: "650px 0px" });
      observer.observe(box.current);
    } else {
      void load();
    }
    return () => {
      observer?.disconnect();
      controller.abort();
    };
  }, [request]);

  useEffect(() => {
    if (!revealCopy.current || !current?.personal) return;
    revealCopy.current = false;
    receipt.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "start" });
  }, [current]);

  function addCopy(copy: PublicNote, reveal: boolean) {
    reset();
    turnAfterLoad.current = false;
    revealCopy.current = reveal;
    setAlbum((previous) => ({
      ...previous, entries: [{ ...copy, personal: true }, ...previous.entries], index: 0,
    }));
  }

  function spread(position: number, preview = false) {
    const note = entries[position];
    const stamp = stampFor(note?.avatar_url, position);
    return (
      <div className={"diary-spread " + (preview ? "diary-preview" : "diary-live")}
        aria-hidden={preview || undefined} inert={preview}>
        {gallery && !preview ? (
          <button className="travel-print" type="button" aria-label="Read next postcard"
            onDragStart={(event) => event.preventDefault()} onClick={() => move(1)} data-cue="next" aria-disabled={busy}>
            <TapedPrint stamp={stamp} />
          </button>
        ) : (
          <div className="travel-print"><TapedPrint stamp={stamp} /></div>
        )}
        <div className="mail">
          {note?.personal && (
            <div className="sender-copy" ref={preview ? undefined : receipt} tabIndex={-1} role="group" aria-label="Your postcard">
              <span className="meta" role="status">
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m3 10 5 5 9-10" />
                </svg>
                Sent · Awaiting review
              </span>
              {preview ? <span>Download postcard</span> : <DownloadPostcard key={note.id} note={note} />}
            </div>
          )}
          <div className="postheading">
            <div className="meta">
              {note && (
                <time dateTime={note.created_at}>{postDate.format(new Date(note.created_at))}</time>
              )}
              To Dhanush Kumar S
            </div>
            <Postmark />
          </div>
          <div aria-live={preview ? "off" : "polite"} aria-atomic="true">
            {note ? (
              <figure className="correspondence">
                <blockquote className={note.message.length > 240 ? "long-note" : undefined}>
                  {note.message}
                </blockquote>
                <figcaption>
                  <div>
                    <strong>{note.name}</strong>
                    {note.roleId ? (
                      <a href={"#" + note.roleId}>{note.role}<Arrow angle={-90} /></a>
                    ) : note.role && <span>{note.role}</span>}
                  </div>
                </figcaption>
              </figure>
            ) : (
              <p className="mail-empty">
                {busy ? "Opening the mail…" : status === "error"
                  ? "The postcards couldn’t be loaded."
                  : "Which moment from working together has stayed with you?"}
              </p>
            )}
          </div>
          {(gallery || status === "error") && (
            <div className="post-tools">
              {status === "error" && !preview && (
                <button className="mail-retry" type="button" onClick={nextPage}>
                  {note ? "Couldn’t load more. Try again" : "Try again"}
                </button>
              )}
              {gallery && (
                <div className="mail-nav">
                  <button type="button" data-cue="previous" aria-label="Previous note"
                    aria-disabled={busy} onClick={() => move(-1)}>
                    <Arrow angle={180} />
                  </button>
                  <span className="meta" role="status">
                    {busy ? "Loading…" : number(position + 1) + " / " + number(entries.length) + (hasMore ? "+" : "")}
                  </span>
                  <button type="button" data-cue="next" aria-label="Next note"
                    aria-disabled={busy} onClick={() => move(1)}>
                    <Arrow angle={0} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  const reverse = turn?.direction === 1 ? turn.target : index;
  return (
    <>
      <div className="signature">
        <WriteNote email={email} onSent={addCopy} />
      </div>
      <div id="guestbook" ref={box}>
        <div
          className="postbox"
          ref={book}
          data-browse={gallery || undefined}
          {...handlers}
          role="group"
          aria-label="Guestbook postcards"
          onKeyDown={(event) => {
            if (!gallery || event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          {spread(index)}
          {turn && (
            <>
              {spread(turn.target, true)}
              <div className="page-flap" aria-hidden="true" inert>
                <div className="diary-spread page-reverse">
                  <div className="travel-print">
                    <TapedPrint stamp={stampFor(entries[reverse].avatar_url, reverse)} />
                  </div>
                  <Postmark />
                </div>
              </div>
              <div className="crease-shadow" aria-hidden="true" />
            </>
          )}
        </div>
      </div>
    </>
  );
}
