import { Correspondence } from "./correspondence";
import { entries } from "@/content/guestbook";
import { profile } from "@/content/profile";
import { Heading } from "./marks";
import { WriteNote } from "./write-note";

export function Feedback() {
  return (
    <section id="feedback" aria-labelledby="feedback-title" className="plate">
      <Heading id="feedback" note="From collaborators" />
      <div className="signature">
        <WriteNote email={profile.email} />
      </div>
      <div id="guestbook">{entries.length > 0 && <Correspondence entries={entries} />}</div>
    </section>
  );
}
