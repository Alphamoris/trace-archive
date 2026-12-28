"use client";

import { useState } from "react";
import type { FeedbackEntry } from "../../resumeData";
import { Postmark, PrintArt, prints } from "./postage";
import { Arrow } from "./marks";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const number = (index: number) => String(index).padStart(2, "0");

export function Correspondence({ entries }: { entries: readonly FeedbackEntry[] }) {
  const [index, setIndex] = useState(0);
  const current = entries[index];
  const gallery = entries.length > 1;
  const move = (step: number) => setIndex((i) => (i + step + entries.length) % entries.length);
  const picture = (
    <>
      <PrintArt key={current.print} print={current.print} />
      <span className="meta">
        {prints[current.print]} <i className="slashes" />
      </span>
    </>
  );
  return (
    <div
      className="postbox"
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
      {gallery ? (
        <button
          className="travel-print"
          type="button"
          aria-label="Read next postcard"
          onClick={() => move(1)}
          data-cue="next"
        >
          {picture}
        </button>
      ) : (
        <div className="travel-print">{picture}</div>
      )}
      <div className="mail">
        <div className="postheading">
          <span className="meta">To Dhanush Kumar S</span>
          <Postmark />
        </div>
        <div aria-live="polite" aria-atomic="true">
          <figure key={index} className="correspondence">
            <blockquote cite={current.source}>“{current.excerpt}”</blockquote>
            <figcaption>
              <div>
                <strong>{current.author}</strong>
                {current.roleId ? (
                  <a href={"#" + current.roleId}>
                    {current.connection}
                    <Arrow angle={-90} />
                  </a>
                ) : (
                  <span>{current.connection}</span>
                )}
              </div>
              <time className="meta" dateTime={current.date}>
                {dateFormat.format(new Date(current.date))}
              </time>
            </figcaption>
          </figure>
        </div>
        <div className="post-tools">
          {current.source && (
            <a href={current.source} target="_blank" rel="noopener noreferrer">
              Original note <Arrow />
            </a>
          )}
          {gallery && (
            <div className="mail-nav">
              <button
                type="button"
                data-cue="previous"
                aria-label="Previous note"
                onClick={() => move(-1)}
              >
                <Arrow angle={180} />
              </button>
              <span className="meta">
                {number(index + 1)} / {number(entries.length)}
              </span>
              <button type="button" data-cue="next" aria-label="Next note" onClick={() => move(1)}>
                <Arrow angle={0} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
