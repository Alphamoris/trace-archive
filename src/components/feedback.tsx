import { Correspondence } from "./correspondence";
import { profile } from "@/content/profile";
import { Heading } from "./marks";

export function Feedback() {
  return (
    <section id="feedback" aria-labelledby="feedback-title" className="plate">
      <Heading id="feedback" note="From collaborators" />
      <Correspondence email={profile.email} />
    </section>
  );
}
