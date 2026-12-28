import { type Case, cases } from "@/content/projects";
import { Voice } from "./voice";
import { Vision } from "./vision";
import { Stream } from "./stream";
import { Inbox } from "./inbox";
import { SmallStudy } from "./small-study";
import { ProofLink } from "./trace";
import { Arrow, Heading, External } from "./marks";

function ProjectNote({ work }: { work: Case }) {
  return (
    <div className="case-body">
      <h4>{work.name}</h4>
      <ol aria-label="System flow">
        {work.flow.map((step, index) => (
          <li key={step}>
            {index > 0 && <Arrow angle={0} />}
            {step}
          </li>
        ))}
      </ol>
      <p>{work.build}</p>
      <p>{work.result}</p>
      <div className="stack">{work.stack}</div>
      {(work.repository || work.demo) && (
        <div className="project-links">
          {work.repository && <External href={work.repository}>View repository</External>}
          {work.demo && <External href={work.demo}>Live demo</External>}
        </div>
      )}
    </div>
  );
}

const features = { signal: Voice, lungs: Vision, pipeline: Stream, mail: Inbox };
const featured = (Object.keys(features) as (keyof typeof features)[]).map((id) => ({
  work: cases.find((item) => item.illustration === id)!,
  Machine: features[id],
}));
const others = cases.filter((work) => !(work.illustration in features));

export function Projects() {
  return (
    <section className="plate night" id="projects" aria-labelledby="projects-title">
      <Heading id="projects" note={cases.length + " engineering studies"} />
      <div className="preface">
        <p>Take a system apart.</p>
        <p>
          Try the working examples below. Your last result from each study becomes part of a{" "}
          <a href="#print">downloadable print</a>. Everything runs in this tab.
        </p>
      </div>
      {featured.map(({ work, Machine }) => (
        <article id={work.illustration} className="feature" key={work.name}>
          <div className="project-copy">
            <div className="meta">{work.field}</div>
            <h3>{work.title}</h3>
            <p>
              {work.illustration === "lungs"
                ? "What detail survives when a filter moves across an image?"
                : work.illustration === "signal"
                  ? "What happens when a voice agent loses one of its three services?"
                  : work.question}
            </p>
            <details>
              <summary className="meta">
                <span className="show-all">Engineering notes</span>
                <span className="show-less">Close notes</span>
                <Arrow angle={90} />
              </summary>
              <ProjectNote work={work} />
            </details>
          </div>
          <div>
            <div className="machine">
              <Machine />
            </div>
            <ProofLink id={work.illustration} />
          </div>
        </article>
      ))}
      <h3 className="subhead meta">
        Smaller experiments <span>05 — {cases.length}</span>
      </h3>
      {others.map((work, i) => (
        <SmallStudy
          key={work.name}
          id={work.illustration}
          index={i + 5}
          question={work.question}
          title={work.title}
          field={work.field}
        >
          <ProjectNote work={work} />
        </SmallStudy>
      ))}
      <p className="provenance">
        Interactive illustrations use sample data. Performance figures are project-reported.
      </p>
    </section>
  );
}
