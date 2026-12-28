import { Correspondence } from "./correspondence";
import { entries } from "@/content/guestbook";
import { profile } from "@/content/profile";
import { Heading, Mark } from "./marks";
import { WriteNote } from "./write-note";

export function Feedback() {
  return (
    <section id="feedback" aria-labelledby="feedback-title" className="plate">
      <Heading id="feedback" note="Guestbook" />
      <div id="guestbook">
        {entries.map((entry) => (
          <Correspondence key={entry.author + entry.date} {...entry} message={entry.excerpt} />
        ))}
      </div>
      <div className="signature">
        <div className="seal" aria-hidden="true">
          <Mark />
        </div>
        <div>
          <h3>Worked together?</h3>
          <p>Share a memory from a project, team or mentorship.</p>
        </div>
        <WriteNote email={profile.email} />
      </div>
    </section>
  );
}
