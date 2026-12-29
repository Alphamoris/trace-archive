"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Frame, JournalEntry } from "@/model";
import { Arrow, External } from "./marks";

function PhotoViewer({ frames, entry }: { frames: Frame[]; entry: number }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const frame = index === null ? null : frames[index];

  function step(by: number) {
    setIndex((i) => i === null ? null : (i + by + frames.length) % frames.length);
  }

  return (
    <>
      <button
        className="open-album"
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(entry);
          viewer.current?.showModal();
        }}
      >
        Open album
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" fill="none">
          <path d="M2 8V2h6m4 0h6v6M2 12v6h6m4 0h6v-6" />
        </svg>
      </button>
      <dialog
        className="photo-viewer"
        ref={viewer}
        aria-label="Field journal album"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        <div className="viewer-bar">
          <span className="meta">Field journal / {String((index ?? 0) + 1).padStart(2, "0")} of {frames.length}</span>
          <button aria-label="Close album" onClick={() => viewer.current?.close()}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="m4 4 16 16M4 20 20 4" />
            </svg>
          </button>
        </div>
        {frame && (
          <>
            <div
              className="viewer-image"
              onTouchStart={({ touches }) => {
                start.current = touches.length === 1 ? touches[0].clientX : null;
              }}
              onTouchEnd={({ changedTouches }) => {
                if (start.current === null) return;
                const dx = changedTouches[0].clientX - start.current;
                if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
                start.current = null;
              }}
            >
              <Image
                key={frame.src}
                src={frame.src}
                alt={frame.alt}
                fill
                sizes="(max-width: 1440px) 94vw, 1360px"
                quality={86}
                loading="eager"
              />
            </div>
            <div className="viewer-bar">
              <button aria-label="Previous picture" onClick={() => step(-1)}><Arrow angle={180} /></button>
              <div aria-live="polite">
                {frame.caption}
                {frame.project && <External href={frame.project}>View Genie on GitHub</External>}
              </div>
              <button aria-label="Next picture" onClick={() => step(1)}><Arrow angle={0} /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

export function Album({ journal }: { journal: JournalEntry[] }) {
  const frames = journal.flatMap(({ photos }) => photos);
  const [current, setCurrent] = useState(0);
  const next = (current + 1) % journal.length;
  return (
    <div className="journal" data-photo={current}>
      <div className="journal-pages" role="group" aria-label="Field journal entries">
        {journal.map(({ title, highlight, story }, i) => (
          <div key={title} className="journal-row">
            <h3>
              <button
                className="journal-entry"
                data-cue="photo"
                aria-expanded={current === i}
                aria-controls={"story-" + i}
                aria-disabled={current === i}
                onClick={() => setCurrent(i)}
              >
                <span className="meta">0{i + 1}</span>
                <span>
                  {title}
                  <span className="meta journal-highlight">{highlight}</span>
                </span>
                <Arrow angle={0} />
              </button>
            </h3>
            <p id={"story-" + i} hidden={current !== i}>
              {story}
            </p>
          </div>
        ))}
      </div>
      <div className="album">
        <figure>
          <button
            className="album-photos"
            onClick={() => setCurrent(next)}
            aria-label={"Next journal entry, " + journal[next].title}
          >
            {journal.map(({ title, photos, collage }, i) => (
              <span
                key={title}
                className={collage ? "album-page album-collage" : "album-page"}
                aria-hidden={current !== i}
              >
                {(collage ? photos : photos.slice(0, 1)).map((photo, j) => (
                  <span className="album-frame" key={photo.src}>
                    <Image
                      alt={photo.alt}
                      src={photo.src}
                      fill
                      style={{
                        objectPosition: photo.position,
                        transformOrigin: photo.position,
                        scale: photo.zoom,
                      }}
                      sizes={j ? "(max-width: 800px) 35vw, 17vw" : "(max-width: 800px) 96vw, 48vw"}
                    />
                  </span>
                ))}
              </span>
            ))}
          </button>
          {current === 0 && (
            <span className="medals" aria-hidden="true">
              <Image src="/skills-medals.webp" width={576} height={432} alt="" unoptimized />
            </span>
          )}
          <figcaption>
            <span aria-live="polite">
              {journal[current].collage ? journal[current].title : journal[current].photos[0].caption}
            </span>
            <PhotoViewer frames={frames} entry={frames.indexOf(journal[current].photos[0])} />
          </figcaption>
        </figure>
        <div className="filmstrip" role="group" aria-label="Journal pictures">
          {journal.map(({ photos: [photo], title }, i) => (
            <button
              key={photo.src}
              aria-label={`0${i + 1} ${title}`}
              aria-pressed={current === i}
              onClick={() => setCurrent(i)}
            >
              <Image alt="" src={photo.src} fill sizes="120px" style={{ objectPosition: photo.position }} />
              <span className="meta">0{i + 1}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
