import { roles, toolkit } from "@/content/profile";
import { Heading, Plus } from "./marks";

import { Connections } from "./connections";
export function Experience() {
  return (
    <section className="plate night" id="experience" aria-labelledby="experience-title">
      <Heading id="experience" note="2024 — Present" />
      <Connections />
      <div className="career split">
        <div className="account">
          <h3>From interfaces to infrastructure.</h3>
          <p>
            My early work was in full-stack development and motion for the web. Today I work on AI
            and the services behind it.
          </p>
          <p>
            Across backend roles, I’ve built payment and subscription APIs with FastAPI and Node.js,
            handled sessions with Redis, and automated deployments on AWS. Logging and monitoring
            help me follow a request after it ships.
          </p>
          <details className="toolkit">
            <summary className="meta">
              Technical toolkit <Plus />
            </summary>
            {toolkit.map(([group, items]) => (
              <div key={group}>
                <h4>{group}</h4>
                <p>{items.join("  /  ")}</p>
              </div>
            ))}
          </details>
        </div>
        <div>
          <div className="subhead meta">
            Role register <span>{roles.length} entries</span>
          </div>
          <ol className="roles">
            {roles.map((job) => {
              const label = (
                <>
                  <div>
                    <h3>{job.company}</h3>
                    <p>{job.role}</p>
                    {job.company === "BRIHAT INFO TECH" && (
                      <a className="job-letter" href="#guestbook">
                        Read Shivam’s note ↘
                      </a>
                    )}
                  </div>
                  <div className="place">
                    <span className="meta">{job.period}</span>
                    <p>{job.location}</p>
                  </div>
                </>
              );
              return (
                <li
                  key={job.company}
                  id={job.company === "BRIHAT INFO TECH" ? "brihat" : undefined}
                >
                  {job.account ? (
                    <details>
                      <summary className="job">
                        {label}
                        <Plus />
                      </summary>
                      <div className="role-story">
                        <p>{job.account}</p>
                        <p className="meta">{job.stack.join(" · ")}</p>
                      </div>
                    </details>
                  ) : (
                    <div className="job">{label}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
