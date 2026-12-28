import { profile } from "@/content/profile";
import Image from "next/image";
import { FieldPrint } from "./field-print";
import { Heading } from "./marks";

export function Beyond() {
  return (
    <section className="plate" id="beyond-code" aria-labelledby="beyond-code-title">
      <Heading id="beyond-code" note="Field journal" />
      <div className="journal">
        <FieldPrint interests={profile.interests}>
          <Image
            alt="Illustration of six climbers ascending a ridge together"
            width={1448}
            height={1086}
            src="/traverse.webp"
            sizes="(max-width: 800px) 90vw, 50vw"
          />
        </FieldPrint>
        <div className="notes">
          <h3>
            What we learn
            <br />
            together.
          </h3>
          <p>
            I started <strong>INGENIOUS</strong> so students could meet people working in tech,
            build something together and find a mentor. More than 500 people have joined us for
            workshops, hackathons and conversations about careers.
          </p>
          <p>
            At the <strong>Tech Innovation Summit</strong> in January 2025, I gave a keynote on the
            future of AI in web development, with live demos and an open Q&amp;A.
          </p>
          <p>
            Hackathons at <strong>MTU and IIT Madras</strong> taught me how to lead a team from a
            problem statement to a working demo in a weekend. We won at both.
          </p>
          <p className="turn-note">
            My other team was Bengaluru United FC. Turn the print over for that story.
          </p>
        </div>
      </div>
    </section>
  );
}
