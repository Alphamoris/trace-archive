"use client";

import Image from "next/image";
import { useMemo, useState, type CSSProperties } from "react";
import type { CredentialRecord } from "@/content/profile";
import { External, Plus, Arrow } from "./marks";

// Editorial order for a cloud, AI and backend portfolio. The face value on a
// chip is the number of records, never a score. Unlisted issuers follow these.
const providers = [
  ["Amazon Web Services Training and Certification", "AWS", "#b2381f"],
  ["Microsoft", "Microsoft", "#21549a"],
  ["Rubrik", "Rubrik", "#146480"],
  ["Palantir Technologies", "Palantir", "#1b202c"],
  ["MongoDB", "MongoDB", "#207457"],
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

// Cut each print to the suit outline in its own square frame.
const prints = [
  { rank: "A", suit: "♠", src: "/summit-ace.webp", outline: "" },
  {
    rank: "K",
    suit: "♥",
    src: "/lake.webp",
    outline: "M50 96C45 88 1 60 1 32C1 3 34 -5 50 20C66 -5 99 3 99 32C99 60 55 88 50 96Z",
  },
  {
    rank: "Q",
    suit: "♣",
    src: "/rail.webp",
    outline:
      "M45 72C34 95 1 85 1 61C1 44 15 35 29 37A24 24 0 1 1 71 37C85 35 99 44 99 61C99 85 66 95 55 72Q55 88 70 97H30Q45 88 45 72Z",
  },
  {
    rank: "J",
    suit: "♦",
    src: "/gondola.webp",
    outline: "M50 0Q70 28 93 50Q70 72 50 100Q30 72 7 50Q30 28 50 0Z",
  },
  {
    rank: "10",
    suit: "♠",
    src: "/ridgeline.webp",
    outline:
      "M50 0C38 19 2 38 2 59C2 86 33 92 46 71Q45 90 29 98H71Q55 90 54 71C67 92 98 86 98 59C98 38 62 19 50 0Z",
  },
];

function CardFace({
  entry,
  name,
  index,
}: {
  entry: CredentialRecord;
  name: string;
  index: number;
}) {
  const print = prints[index % prints.length];
  const rank = (
    <span className="rank" aria-hidden="true">
      {print.rank}
      <b>{print.suit}</b>
    </span>
  );
  const title = entry.title
    .replace(/^(AWS Certified |Microsoft Certified: )/, "")
    .replace(" - ", " –\u00a0");
  return (
    <article
      className="card-face"
      data-suit={print.suit}
      style={{ "--order": index } as CSSProperties}
    >
      {rank}
      <span className="card-type meta">
        {name} · {entry.year}
      </span>
      <div className="print" aria-hidden="true">
        <div
          className={print.outline ? "suit-art cut" : "suit-art"}
          style={print.outline ? { clipPath: `url(#suit-${print.rank})` } : undefined}
        >
          <Image
            src={print.src}
            alt=""
            fill
            sizes="(max-width: 760px) 100px, 290px"
            draggable={false}
          />
        </div>
      </div>
      <h4 id={`record-${index}`}>{title}</h4>
      {entry.href ? (
        <a
          className="verify"
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-labelledby={`verify-${index} record-${index}`}
        >
          <span id={`verify-${index}`}>
            {linkLabel(entry)}
            <span className="sr-only"> (new tab)</span>
          </span>
          <Arrow />
        </a>
      ) : (
        <span className="broken">Verification unavailable</span>
      )}
      {rank}
    </article>
  );
}

export function Catalogue({ entries }: { entries: CredentialRecord[] }) {
  const deck = useMemo(() => buildDeck(entries), [entries]);
  const [selected, select] = useState(0);
  const provider = deck[selected];
  const count = provider.cards.length;
  function shuffle() {
    select((selected + 1 + Math.floor(Math.random() * (deck.length - 1))) % deck.length);
  }
  return (
    <div className="catalogue">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          {prints.slice(1).map(({ rank, outline }) => (
            <clipPath key={rank} id={"suit-" + rank} clipPathUnits="objectBoundingBox">
              <path d={outline} transform="scale(.01)" />
            </clipPath>
          ))}
        </defs>
      </svg>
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
                onClick={() => select(i)}
                aria-controls="credential-hand"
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
        <div
          id="credential-hand"
          className="hand"
          key={provider.issuer}
          data-count={count}
          role="group"
          aria-label={provider.name + " credentials"}
        >
          {provider.cards.map((entry, index) => (
            <CardFace key={entry.title} entry={entry} name={provider.name} index={index} />
          ))}
        </div>
        <span className="sr-only" role="status">
          Showing {count} {provider.name} {count === 1 ? "credential" : "credentials"}
        </span>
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
