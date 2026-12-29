import { TraceMotion } from "@/components/trace-motion";
import { Cursor } from "@/components/cursor";
import { Cover } from "@/components/cover";
import { Navigation } from "@/components/navigation";
import { Experience } from "@/components/experience";
import { Credentials } from "@/components/credentials";
import { Beyond } from "@/components/beyond";
import { Projects } from "@/components/projects";
import { Feedback } from "@/components/feedback";
import { Contact } from "@/components/contact";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
      <Cursor />
      <TraceMotion />
      <Navigation />
      <main>
        <Cover />
        <Experience />
        <Credentials />
        <Beyond />
        <Projects />
        <Feedback />
        <Contact />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            alternateName: "Alphamoris",
            url: "https://alphamoris.dev/",
            jobTitle: profile.profession,
            description: profile.summary,
            sameAs: Object.values(profile.channels),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
