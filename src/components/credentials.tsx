import { achievements, credentials, education } from "@/content/profile";
import { Heading, External } from "./marks";
import { Catalogue } from "./catalogue";

export function Credentials() {
  const award = achievements.find((item) => item.category === "professional");
  return (
    <section className="plate" id="credentials" aria-labelledby="credentials-title">
      <Heading id="credentials" note="Certifications & education" />
      <Catalogue entries={credentials} />
      <section className="education" aria-labelledby="education-title">
        <h3 id="education-title" className="subhead meta">
          Education <span>Chennai, India</span>
        </h3>
        <div className="schools">
          {education.map((item) => {
            const diploma = item.institution.startsWith("Honour");
            const [degree, score] = item.degree.split(", GPA: ");
            return (
              <article key={item.institution} className="school">
                <div className="meta">
                  {item.date} {score && <span> / GPA {score}</span>}
                </div>
                <h4>{diploma ? degree : item.institution}</h4>
                <p>{diploma ? "Honours Diploma in Full Stack Development" : degree}</p>
                {item.certificate && <External href={item.certificate}>View diploma</External>}
              </article>
            );
          })}
        </div>
        {award && (
          <p className="award">
            <span aria-hidden="true">✦</span> {award.title}{" "}
            <span className="meta">LUMAQI · {award.date}</span>
          </p>
        )}
      </section>
    </section>
  );
}
