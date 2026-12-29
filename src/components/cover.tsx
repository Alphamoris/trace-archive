import { chapters } from "@/content/chapters";
import { profile } from "@/content/profile";
import { Landscape } from "./landscape";

export function Cover() {
  return (
    <section className="cover" id="origin" aria-label="Introduction">
      <Landscape>
        <p className="meta">
          <i className="slashes" /> {profile.profession}
        </p>
        <h1 aria-label={profile.name}>
          <span>Dhanush</span>{" "}
          <span>
            Kumar S<i />
          </span>
        </h1>
        <p className="specialties">{profile.headline}</p>
      </Landscape>
      <nav className="contents" aria-label="Contents">
        {chapters.map(({ id, title }, i) => (
          <a href={"#" + id} key={id}>
            <small className="meta">0{i + 1}</small>
            {title}
          </a>
        ))}
      </nav>
    </section>
  );
}
