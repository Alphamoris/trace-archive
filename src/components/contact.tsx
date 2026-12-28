import Image from "next/image";
import { CopyEmail } from "./copy-email";
import { profile } from "@/content/profile";
import { Heading, External, Arrow, Mark } from "./marks";

export function Contact() {
  return (
    <section className="plate night" id="contact" aria-labelledby="contact-title">
      <Image className="refuge" alt="" width={1942} height={809} src="/refuge.webp" unoptimized />
      <Heading id="contact" note="End of archive" />
      <div className="contact-grid">
        <div className="reach">
          <a href={"mailto:" + profile.email}>
            <span>Let’s talk.</span>
            <span aria-hidden="true" className="cabin" />
            <Arrow />
          </a>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="channels">
          <External href={profile.calendly}>Book a call</External>
          {Object.entries(profile.channels).map(([name, url]) => (
            <External key={name} href={url}>
              {name}
            </External>
          ))}
        </div>
      </div>
      <footer>
        <a href="#origin" className="brand" aria-label="Alphamoris, return to cover">
          <Mark />
          Alphamoris
        </a>
        <span className="meta">© {profile.name}</span>
        <a href="#origin" className="meta top-link">
          Back to top{" "}
          <span className="round">
            <Arrow angle={-90} />
          </span>
        </a>
      </footer>
    </section>
  );
}
