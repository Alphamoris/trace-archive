"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow } from "./marks";

const photos = [
  {
    src: "/por4.jpg",
    alt: "Dhanush in front of a hackathon wall covered with handwritten notes",
    caption: "Hackathon memory wall",
  },
  {
    src: "/por5.jpg",
    alt: "Dhanush next to a large illuminated Google sign",
    caption: "Beside the big G",
  },
];

export function Album() {
  const [current, setCurrent] = useState(0);
  return (
    <figure className="album" data-photo={current}>
      <div className="album-photos">
        {photos.map(({ src, alt }, i) => (
          <Image
            key={src}
            aria-hidden={current !== i}
            alt={alt}
            src={src}
            fill
            sizes="(max-width:800px) 90vw, 45vw"
          />
        ))}
      </div>
      <figcaption>
        <span aria-live="polite">{photos[current].caption}</span>
        <button onClick={() => setCurrent((current + 1) % photos.length)} className="meta">
          Next photo <Arrow angle={0} />
        </button>
      </figcaption>
    </figure>
  );
}
