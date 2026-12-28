import Image from "next/image";
import { profile } from "@/content/profile";
import { Landscape } from "./landscape";

export function Cover() {
  return (
    <section className="cover" id="origin" aria-label="Introduction">
      <div className="identity">
        <p className="meta">
          <i className="slashes" />
          {profile.name}
        </p>
        <h1 aria-label="Alpha Moris">
          <span>Alpha</span>
          <span>
            Moris
            <i />
          </span>
        </h1>
        <p className="intro">
          Backend-focused Software Engineer
          <br />
          building AI systems &amp; cloud infrastructure.
        </p>
      </div>
      <Landscape>
        <Image
          alt=""
          src="/ascent.webp"
          fill
          preload
          sizes="(max-width: 700px) 216vw, (max-width: 1100px) 135vw, 110vw"
          quality={86}
        />
      </Landscape>
    </section>
  );
}
