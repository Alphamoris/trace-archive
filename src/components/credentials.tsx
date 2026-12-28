import { achievements, credentials, education } from "@/content/profile";
import { Heading, External } from "./marks";
import { Catalogue } from "./catalogue";

export function Credentials() {
  const award = achievements.find((item) => item.category === "professional");
  return (
    <section className="plate" id="credentials" aria-labelledby="credentials-title">
      <Heading id="credentials" note="Academic & professional" />
      <div className="split evidence">
        <div>
          <h3 className="subhead meta">
            Education <span>Chennai, India</span>
          </h3>
          {education.map((item) => {
            const diploma = item.institution.startsWith("Honour");
            const [degree, score] = item.degree.split(", GPA: ");
            return (
              <article key={item.institution} className="school">
                <div className="meta">
                  {item.date} {score && <span>/ GPA {score}</span>}
                </div>
                <h4>{diploma ? degree : item.institution}</h4>
                <p>{diploma ? "Honours Diploma in Full Stack Development" : degree}</p>
                <p className="subjects">{item.subjects.join(" · ")}</p>
                {item.certificate && <External href={item.certificate}>View diploma</External>}
              </article>
            );
          })}
          {award && (
            <div className="award">
              <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                {Array.from({ length: 24 }, (_, i) => (
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="25"
                    ry="48"
                    transform={"rotate(" + i * 7.5 + " 50 50)"}
                    key={i}
                  />
                ))}
                <path
                  d="M50 31 55 45 70 45 58 54 62 68 50 59 38 68 42 54 30 45 45 45Z"
                  fill="currentColor"
                />
              </svg>
              <div>
                <h4>{award.title}</h4>
                <span className="meta">LUMAQI · {award.date}</span>
              </div>
            </div>
          )}
        </div>
        <Catalogue entries={credentials} />
      </div>
    </section>
  );
}
