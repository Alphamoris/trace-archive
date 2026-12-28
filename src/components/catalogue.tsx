"use client";

import Image from "next/image";
import { useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { CredentialRecord } from "@/content/profile";
import { External, Plus, Arrow } from "./marks";

// Editorial order for a cloud, AI and backend portfolio. The face value on a
// chip is the number of records, never a score. Unlisted issuers follow these.
const providers = [
  ["Amazon Web Services Training and Certification", "AWS", "#b2381f"],
  ["Microsoft", "Microsoft", "#21549a"],
  ["Palantir Technologies", "Palantir", "#1b202c"],
  ["MongoDB", "MongoDB", "#207457"],
  ["Rubrik", "Rubrik", "#146480"],
  ["Meta", "Meta", "#4f427c"],
  ["Coursera", "Coursera", "#23528e"],
  ["Postman", "Postman", "#b6451b"],
  ["McKinsey.org", "McKinsey.org", "#6a3346"],
];

function buildDeck(entries: CredentialRecord[]) {
  const order = providers.map(([issuer]) => issuer);
  const issuers = [...new Set([...order, ...entries.map((entry) => entry.issuer)])];
  return issuers
    .map((issuer, i) => ({
      issuer,
      name: providers[i]?.[1] ?? issuer,
      color: providers[i]?.[2] ?? "#163c34",
      cards: entries.filter((entry) => entry.issuer === issuer),
    }))
    .filter((provider) => provider.cards.length);
}

function dates(entry: CredentialRecord) {
  return [
    entry.issuedDate ? "Issued " + entry.issuedDate : entry.year,
    entry.expirationDate && "Expires " + entry.expirationDate,
  ]
    .filter(Boolean)
    .join(" · ");
}
function linkLabel(entry: CredentialRecord) {
  return entry.href?.includes("credly.com/users/") ? "Credly profile" : "View credential";
}

function CardFace({ entry, name }: { entry: CredentialRecord; name: string }) {
  return (
    <article className="card-face">
      <span className="rank" aria-hidden="true">
        A<b>♠</b>
      </span>
      <div className="card-type meta">{name}</div>
      <Image
        src="/summit-ace.webp"
        alt=""
        width={820}
        height={547}
        sizes="(max-width: 700px) 170px, 260px"
        draggable={false}
      />
      <h4>{entry.title}</h4>
      <span className="card-date">{entry.year}</span>
      {entry.href ? (
        <External href={entry.href}>{linkLabel(entry)}</External>
      ) : (
        <span className="broken">Verification unavailable</span>
      )}
      <span className="rank" aria-hidden="true">
        A<b>♠</b>
      </span>
    </article>
  );
}

export function Catalogue({ entries }: { entries: CredentialRecord[] }) {
  const deck = useMemo(() => buildDeck(entries), [entries]);
  const [selected, select] = useState(0);
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const provider = deck[selected];
  const count = provider.cards.length;
  const entry = provider.cards[index];

  function turn(step: number) {
    setIndex((value) => (value + step + count) % count);
  }
  function deal(i: number) {
    if (i === selected) return turn(1);
    select(i);
    setIndex(0);
  }
  function shuffle() {
    if (deck.length < 2) return turn(1);
    const next = (selected + 1 + Math.floor(Math.random() * (deck.length - 1))) % deck.length;
    select(next);
    setIndex(Math.floor(Math.random() * deck[next].cards.length));
  }
  function tilt(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (drag.current) {
      const delta = Math.min(92, Math.max(-92, event.clientX - drag.current.x));
      el.style.setProperty("--shift", delta + "px");
      el.style.setProperty("--twist", delta * 0.1 + "deg");
    } else if (event.pointerType === "mouse") {
      el.style.setProperty(
        "--tilt-x",
        (0.5 - (event.clientY - rect.top) / rect.height) * 12 + "deg",
      );
      el.style.setProperty(
        "--tilt-y",
        ((event.clientX - rect.left) / rect.width - 0.5) * 14 + "deg",
      );
    }
  }
  function release(el: HTMLDivElement) {
    drag.current = null;
    el.removeAttribute("data-drag");
    for (const prop of ["--shift", "--twist", "--tilt-x", "--tilt-y"])
      el.style.removeProperty(prop);
  }
  return (
    <div className="catalogue">
      <h3 className="sr-only">Certifications</h3>
      <div className="table-felt">
        <div className="bank">
          <div className="bank-top">
            <h4>Pick a provider</h4>
            <button type="button" className="shuffle" onClick={shuffle} data-cue="shuffle">
              <svg
                viewBox="0 0 22 22"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <path d="M2 5H5C10 5 12 17 16 17H20M17 14L20 17L17 20M2 17H5Q7 17 9 14M13 8Q15 5 17 5H20M17 2L20 5L17 8" />
              </svg>
              Shuffle
            </button>
          </div>
          <div className="chips" role="group" aria-label="Credentials by provider">
            {deck.map((item, i) => (
              <button
                key={item.issuer}
                type="button"
                aria-pressed={selected === i}
                className="provider"
                data-cue="deal"
                onClick={() => deal(i)}
                style={{ "--chip": item.color } as CSSProperties}
              >
                <span className="chip">
                  <b>{item.cards.length}</b>
                </span>
                <span>
                  {item.name}
                  <span className="sr-only">
                    {item.cards.length === 1 ? " credential" : " credentials"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="hand" role="group" aria-label="Selected credentials">
          <div
            className="stacked"
            data-cue={count > 1 ? "swipe" : undefined}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0 || count < 2 || (e.target as Element).closest("a"))
                return;
              drag.current = { x: e.clientX, id: e.pointerId };
              e.currentTarget.setPointerCapture(e.pointerId);
              e.currentTarget.dataset.drag = "";
            }}
            onPointerMove={tilt}
            onPointerUp={(e) => {
              if (!drag.current || drag.current.id !== e.pointerId) return;
              const travel = e.clientX - drag.current.x;
              if (Math.abs(travel) > 32) turn(travel < 0 ? 1 : -1);
              release(e.currentTarget);
            }}
            onPointerLeave={(e) => {
              if (!drag.current) release(e.currentTarget);
            }}
            onLostPointerCapture={(e) => release(e.currentTarget)}
            onPointerCancel={(e) => release(e.currentTarget)}
          >
            <i className="back" aria-hidden="true" />
            <i className="back" aria-hidden="true" />
            <CardFace key={entry.title} name={provider.name} entry={entry} />
          </div>
          <div className="turn-card">
            <button
              type="button"
              data-cue="previous"
              disabled={count < 2}
              aria-label="Previous credential"
              onClick={() => turn(-1)}
            >
              <Arrow angle={180} />
            </button>
            <span className="meta">
              {provider.name} · {index + 1} / {count}
            </span>
            <button
              type="button"
              data-cue="next"
              disabled={count < 2}
              aria-label="Next credential"
              onClick={() => turn(1)}
            >
              <Arrow angle={0} />
            </button>
          </div>
          <span className="sr-only" role="status">
            {entry.title}, {index + 1} of {count} for {provider.name}
          </span>
        </div>
      </div>
      <details>
        <summary className="meta">
          <span className="show-all">View all {entries.length} credentials</span>
          <span className="show-less">Close credential list</span>
          <Plus />
        </summary>
        <ul className="records-list">
          {deck.flatMap((item) =>
            item.cards.map((record) => {
              const description = (
                <span>
                  <span className="meta">{item.name}</span>
                  <strong>{record.title}</strong>
                  <span className="cert-dates">
                    {dates(record)}
                    {record.href?.includes("credly.com/users/") && " · Credly profile"}
                    {!record.href && " · Verification unavailable"}
                  </span>
                </span>
              );
              return (
                <li key={record.title}>
                  {record.href ? (
                    <External href={record.href}>{description}</External>
                  ) : (
                    <div>{description}</div>
                  )}
                </li>
              );
            }),
          )}
        </ul>
      </details>
    </div>
  );
}
