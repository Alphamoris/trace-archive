import { profile } from "@/content/profile";
import { Album } from "./album";
import { Heading } from "./marks";

export function Beyond() {
  return (
    <section className="plate" id="beyond-code" aria-labelledby="beyond-code-title">
      <Heading id="beyond-code" note="Field journal">
        <svg
          className="playbook"
          viewBox="0 0 245 112"
          aria-hidden="true"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <g stroke="#24170e">
            <path d="M66 92l12-15m-12 1 13 12M122 55l12-17m-13 3 16 12M175 88l15-17m-16 2 17 12" />
            <path d="M207 8h31v44h-31" opacity=".65" />
          </g>
          <g stroke="#fff2cc">
            <path strokeDasharray="5 7" d="M14 73 Q29 4 76 27 L140 91 Q161 111 184 27 L222 29" />
            <path d="M211 22l13 7-12 7" />
            <circle cx="14" cy="73" r="9" />
            <circle cx="76" cy="27" r="9" />
            <circle cx="140" cy="91" r="9" />
            <circle cx="184" cy="27" r="9" />
          </g>
          <circle className="ball" fill="#fff2cc" r="5" />
        </svg>
      </Heading>
      <div className="journal">
        <div className="notes">
          <h3>
            Who’s on
            <br />
            my team?
          </h3>
          <p>
            From 2023 to 2025, I played professional football for{" "}
            <strong>Bengaluru United FC</strong>. I competed nationally while studying. Training
            with the team had to fit around classes, and classes around tournaments.
          </p>
          <p>
            A hackathon gives a team a weekend. At <strong>MTU and IIT Madras</strong>, I led teams
            from a problem statement to a working demo and a pitch. We won at both.
          </p>
          <p>
            I started <strong>INGENIOUS</strong> to bring students and people working in tech
            together. The community grew past 500 members. I ran workshops and mentored over 100
            developers.
          </p>
          <p>
            At the <strong>Tech Innovation Summit</strong> in January 2025, I gave a keynote about
            AI in web development, with live demos and an open Q&amp;A.
          </p>
        </div>
        <Album />
      </div>
      <div className="interests">
        <h4 className="meta">What I keep coming back to</h4>
        {profile.interests.join("   /   ")}
      </div>
    </section>
  );
}
