import { Impressions } from "./impressions";
import { profile } from "@/content/profile";
import { Heading, External, Arrow, Mark } from "./marks";

export function Contact() {
  return (
    <section className="plate night" id="contact" aria-labelledby="contact-title">
      <Heading id="contact" note="End of archive" />
      <div className="contact-grid">
        <div className="reach">
          <a href={"mailto:" + profile.email}>
            <span>Let’s talk.</span>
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
      <Impressions email={profile.email} />
      <footer>
        <a href="#origin" className="brand" aria-label="Alpha Moris, return to cover">
          <Mark />
          Alpha Moris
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
