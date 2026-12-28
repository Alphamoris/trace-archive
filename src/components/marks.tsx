import { chapters, type Chapter } from "@/content/chapters";

export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 68 38" className="mark" fill="currentColor">
      <path d="M0 36 18 2h10L10 36zm16 0L34 2h9L25 36zm15 0L49 2h2l17 34H57l-7-15-8 15z" />
    </svg>
  );
}

export function Arrow({ angle = -45 }: { angle?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M2 12h19M13 4l8 8-8 8" />
    </svg>
  );
}

export function Plus() {
  return <span className="plus" aria-hidden="true" />;
}

export function Heading({ id, note }: { id: Chapter; note: string }) {
  const index = chapters.findIndex((chapter) => chapter.id === id);
  return (
    <div className="chapter-heading">
      <div className="meta chapter-caption">
        <span>
          <i className="slashes" /> Trace / 0{index + 1}
        </span>
        {note}
      </div>
      <h2 id={id + "-title"}>{chapters[index].title}</h2>
    </div>
  );
}

export function External({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={"external " + className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <Arrow />
      <span className="sr-only"> (new tab)</span>
    </a>
  );
}
