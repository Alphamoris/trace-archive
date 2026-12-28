import { Mark } from "./marks";

type LetterProps = {
  author: string;
  connection: string;
  message: string;
  source?: string;
  roleId?: string;
  date?: string;
};

export function Correspondence({ author, connection, message, date, source, roleId }: LetterProps) {
  return (
    <figure className="correspondence">
      <div className="letterhead">
        <span className="meta">
          From / {author}
          <br />
          {connection}
        </span>
        <span className="postage" aria-hidden="true">
          <Mark />
          <span>AM</span>
        </span>
      </div>
      <blockquote cite={source}>“{message}”</blockquote>
      <figcaption>
        {date ? (
          <time className="meta" dateTime={date}>
            {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" }).format(
              new Date(date),
            )}
          </time>
        ) : (
          <span className="meta">Private preview · Unsent</span>
        )}
        {source && <span className="meta">Guestbook excerpt</span>}
        {roleId && <a href={"#" + roleId}>Where we worked ↗</a>}
      </figcaption>
    </figure>
  );
}
