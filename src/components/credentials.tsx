import Image from "next/image";
import { credentials, education, profile } from "@/content/profile";
import { Heading, External } from "./marks";
import { Catalogue } from "./catalogue";

// The fine lines cross like the engraved borders on a printed diploma.
const engraving = Array.from({ length: 9 }, (_, i) => {
  const y = (i - 4) * 6;
  return `M0 0 C65 0 74 ${y} 130 0 S213 ${-y * 2} 250 ${-y * 2}
          M500 0 C435 0 426 ${-y} 370 0 S287 ${y * 2} 250 ${y * 2}`;
}).join(" ");

function SchoolSeal({ logo }: { logo: string }) {
  return (
    <div className="school-emblem" aria-hidden="true">
      <svg viewBox="0 -50 500 100" preserveAspectRatio="none" fill="none" stroke="currentColor">
        <path d={engraving} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="school-seal">
        <div className="school-logo">
          <Image
            src={logo}
            alt=""
            fill
            sizes="(max-width: 800px) 76px, (max-width: 1440px) 112px, 136px"
            quality={86}
          />
        </div>
      </div>
    </div>
  );
}

export function Credentials() {
  const location = education[0]?.location;
  return (
    <section className="plate" id="credentials" aria-labelledby="credentials-title">
      <div className="chapter-intro">
        <Heading id="credentials" note={`${credentials.length} credentials · 15 in 6 months`} />
        <p>{profile.credentialStory}</p>
      </div>
      <Catalogue entries={credentials} />
      <section className="education" aria-labelledby="education-title">
        <header className="education-heading">
          <h3 id="education-title">Academic Background</h3>
          {location && education.every((school) => school.location === location) && (
            <p className="meta">{location}</p>
          )}
        </header>
        <div className="schools">
          {education.map((item) => {
            const [degree, score] = item.degree.split(", GPA: ");
            return (
              <article key={item.institution} className="school">
                {item.logo && <SchoolSeal logo={item.logo} />}
                <div className="meta">
                  {item.date} {score && <span>| GPA {score}</span>}
                </div>
                <h4>{item.institution}</h4>
                <p>{degree}</p>
                {item.certificate && <External href={item.certificate}>View diploma</External>}
              </article>
            );
          })}
        </div>
      </section>
    </section>
  );
}
