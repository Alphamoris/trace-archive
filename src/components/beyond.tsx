import { profile } from "@/content/profile";
import { journal } from "../../resumeData";
import { Album } from "./album";
import { Heading } from "./marks";

export function Beyond() {
  return (
    <section className="plate" id="beyond-code" aria-labelledby="beyond-code-title">
      <Heading id="beyond-code" note="Achievements & leadership">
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
      <Album journal={journal} />
      <div className="interests">
        <h4 className="meta">Ask me about</h4>
        {profile.interests.join("   /   ")}
      </div>
    </section>
  );
}
