import Image from "next/image";
import { chapters } from "@/content/chapters";
import { Landscape } from "./landscape";

export function Cover() {
  return (
    <section className="cover" id="origin" aria-label="Introduction">
      <Landscape
        artwork={
          <Image
            alt=""
            src="/ascent.webp"
            fill
            preload
            sizes="(max-width: 700px) 220vw, (max-aspect-ratio: 1/1) 155vw, 115vw"
            quality={86}
          />
        }
      >
        <p className="meta">
          <i className="slashes" /> Software Engineer
        </p>
        <h1 aria-label="Dhanush Kumar S">
          <span>Dhanush</span>{" "}
          <span>
            Kumar S<i />
          </span>
        </h1>
        <p className="specialties">
          I build backend services, AI agents and the infrastructure they run on.
        </p>
      </Landscape>
      <nav className="contents" aria-label="Contents">
        {chapters.map(({ id, title }, i) => (
          <a href={"#" + id} key={id}>
            <small className="meta">0{i + 1}</small>
            {title}
          </a>
        ))}
      </nav>
    </section>
  );
}
