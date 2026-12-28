import { roles } from "@/content/profile";
import { Expedition } from "./expedition";
import { Heading, Plus } from "./marks";

export function Experience() {
  return (
    <section className="plate night" id="experience" aria-labelledby="experience-title">
      <Heading id="experience" note="2024 — Present" />
      <Expedition
        stops={roles.map(({ company, location }) => ({
          id:
            company === "BRIHAT INFO TECH"
              ? "brihat"
              : company.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          company,
          location,
        }))}
      >
        {roles.map((job, index) => (
          <details key={job.company}>
            <summary className="job">
              <span className="job-number" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
              </div>
              <span className="meta">{job.period}</span>
              <Plus />
            </summary>
            <div className="role-story">
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </Expedition>
    </section>
  );
}
