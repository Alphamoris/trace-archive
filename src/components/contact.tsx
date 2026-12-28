import Image from "next/image";
import { profile } from "@/content/profile";
import { Heading, External, Arrow } from "./marks";
import { RefugeStars } from "./sky";
import { Lightning } from "./lightning";

export function Contact() {
  return (
    <section className="plate night" id="contact" aria-labelledby="contact-title">
      <Image className="refuge" alt="" width={1942} height={809} src="/refuge.webp" unoptimized />
      <RefugeStars />
      <Lightning scene="refuge" />
      <Heading id="contact" note="End of archive" />
      <div className="contact-grid">
        <div className="reach">
          <a href={"mailto:" + profile.email}>
            <span>Let’s talk.</span>
            <span aria-hidden="true" className="cabin" />
            <Arrow />
          </a>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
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
    </section>
  );
}
