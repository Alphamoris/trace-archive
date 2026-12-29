import Image from "next/image";
import { profile, roles } from "@/content/profile";
import { Expedition } from "./expedition";
import { External, Heading, Plus } from "./marks";

export function Experience() {
  const stops = roles.map(({ id, company, location, logo }) => ({
    id,
    company,
    location,
    mark: logo && (
      <span className="company-mark" aria-hidden="true">
        <Image src={logo} alt="" width={48} height={48} unoptimized />
      </span>
    ),
  }));

  return (
    <section className="plate night" id="experience" aria-labelledby="experience-title">
      <div className="chapter-intro">
        <Heading id="experience" note="2024 — Present" />
        <p>{profile.about}</p>
      </div>
      <Expedition stops={stops}>
        {roles.map((job, index) => (
          <details key={job.id}>
            <summary className="job">
              {stops[index].mark || (
                <span className="job-number" aria-hidden="true">
                  {index + 1}
                </span>
              )}
              <div>
                <h3>
                  {job.company}
                  {job.affiliation && <small className="meta">{job.affiliation}</small>}
                </h3>
                <p>{job.title}</p>
              </div>
              <span className="meta">{job.period}</span>
              <Plus />
            </summary>
            <div className="role-story">
              <h4>{job.focus}</h4>
              <ul>
                {job.responsibilities.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.recognition && (
                <p className="role-credit">
                  {job.recognition.url ? (
                    <External href={job.recognition.url}>{job.recognition.text}</External>
                  ) : job.recognition.text}
                </p>
              )}
            </div>
          </details>
        ))}
      </Expedition>
    </section>
  );
}
