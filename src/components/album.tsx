"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow } from "./marks";

const entries = [
  {
    title: "On the pitch",
    src: "/football.webp",
    alt: "Illustration of a footballer running onto a mountain pitch at sunset",
    caption: "Bengaluru United FC",
    tag: "2023 – 2025",
    story: (
      <>
        I played professional football for <strong>Bengaluru United FC</strong> and competed
        nationally while studying. Some weeks I planned training around classes. On tournament
        weeks, it was the other way round.
      </>
    ),
  },
  {
    title: "Hackathon nights",
    src: "/por4.jpg",
    alt: "Dhanush in front of a hackathon wall covered with handwritten notes",
    caption: "The hackathon memory wall",
    tag: "5 wins",
    story: (
      <>
        One weekend to pick a problem, build a demo and convince the judges. I led teams to wins at{" "}
        <strong>MTU and IIT Madras</strong>, two of my five national hackathon wins.
      </>
    ),
  },
  {
    title: "Building INGENIOUS",
    src: "/por5.jpg",
    alt: "Dhanush next to a large illuminated Google sign",
    caption: "Beside the big G",
    tag: "Community",
    story: (
      <>
        I started <strong>INGENIOUS</strong> so students could meet people already working in tech.
        We grew to more than 500 members. I organised 15 events and mentored over 100 developers.
      </>
    ),
  },
  {
    title: "On stage",
    src: "/profile.jpg",
    alt: "Dhanush speaking at a lectern",
    caption: "Behind the microphone",
    tag: "Speaking",
    story: (
      <>
        In January 2025 I gave a keynote at the <strong>Tech Innovation Summit</strong>. I showed
        how AI fits into web development through live demos, then opened the floor for questions.
      </>
    ),
  },
];

export function Album() {
  const [current, setCurrent] = useState(0);
  const active = entries[current];
  return (
    <div className="journal" data-photo={current}>
      <div className="journal-pages" role="group" aria-label="Field journal entries">
        {entries.map((entry, i) => (
          <div key={entry.title} className="journal-row">
            <h3>
              <button
                className="journal-entry"
                data-cue="photo"
                aria-expanded={current === i}
                aria-controls={"story-" + i}
                onClick={() => setCurrent(i)}
              >
                <span className="meta">0{i + 1}</span>
                {entry.title}
                <Arrow angle={0} />
              </button>
            </h3>
            <p id={"story-" + i} hidden={current !== i}>
              {entry.story}
            </p>
          </div>
        ))}
      </div>
      <div className="album">
        <figure>
          <button
            className="album-photos"
            onClick={() => setCurrent((current + 1) % entries.length)}
            aria-label={"Next journal entry, " + entries[(current + 1) % entries.length].title}
          >
            {entries.map(({ src, alt }, i) => (
              <Image
                key={src}
                aria-hidden={current !== i}
                alt={alt}
                src={src}
                fill
                sizes="(max-width:800px) 90vw, 45vw"
              />
            ))}
          </button>
          <figcaption aria-live="polite">
            <span>{active.caption}</span>
            <span className="meta">{active.tag}</span>
          </figcaption>
        </figure>
        <div className="filmstrip" role="group" aria-label="Journal pictures">
          {entries.map(({ src, title }, i) => (
            <button
              key={src}
              aria-label={`0${i + 1} ${title}`}
              aria-pressed={current === i}
              onClick={() => setCurrent(i)}
            >
              <Image alt="" src={src} fill sizes="130px" />
              <span className="meta">0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
