"use client";
import { useState } from "react";
import { Arrow } from "./marks";

const destinations = [
  ["mail", "Email Control"],
  ["signal", "Voice Agent"],
  ["pipeline", "Cloud Pipeline"],
  ["beyond-code", "Beyond Code"],
];

const routes = [
  {
    name: "YAL.AI",
    area: "Interfaces",
    label: "Next.js",
    links: [0],
    text: "At YAL.AI I worked on motion and shared state. In the inbox, the same Next.js foundation helps turn several accounts into a single view.",
  },
  {
    name: "Lumaqi",
    area: "Backend",
    label: "Redis",
    links: [0, 1],
    text: "At LUMAQI I tuned database queries. Redis takes on two different jobs in my projects, caching repeated reads in one and keeping conversations separate in the other.",
  },
  {
    name: "Six roles",
    area: "Services",
    label: "Python & APIs",
    links: [0, 1, 2],
    text: "I’ve worked on APIs, payments and deployments across backend roles. Follow FastAPI into the inbox and voice agent, or AWS into event processing.",
  },
  {
    name: "Ingenious",
    area: "Community",
    label: "Mentoring",
    links: [3],
    text: "At INGENIOUS, I mentored developers and brought students into the same room as working engineers. The story continues on the other side of the ridge.",
  },
];

export function Connections() {
  const [focus, setFocus] = useState(2);
  const selected = routes[focus];
  return (
    <div className="connections">
      <div className="weave-titles meta">
        <span>Choose a role</span>
        <span>Shared skills</span>
        <span>Related work</span>
      </div>
      <div className="weave">
        <div>
          {routes.map(({ name, area }, i) => (
            <button key={name} aria-pressed={i === focus} onClick={() => setFocus(i)}>
              {name}
              <small className="meta">{area}</small>
            </button>
          ))}
        </div>
        <div className="wires" aria-hidden="true">
          <svg viewBox="0 0 500 400" preserveAspectRatio="none" fill="none">
            {routes.map(({ links }, i) =>
              links.map((j) => {
                const y = 50 + i * 100,
                  z = 50 + j * 100;
                return (
                  <g key={i + "-" + j} className={focus === i ? "hot" : ""}>
                    {Array.from({ length: focus === i ? 14 : 1 }, (_, k) => {
                      const off = focus === i ? (k - 6.5) * 3.4 : 0;
                      return (
                        <path
                          key={k}
                          d={
                            "M0 " +
                            (y + off / 3) +
                            " C170 " +
                            (y + off * 2) +
                            " 155 " +
                            (200 + off) +
                            " 250 " +
                            (200 + off) +
                            " S330 " +
                            (z + off * 2) +
                            " 500 " +
                            (z + off)
                          }
                          pathLength={focus === i ? 1 : undefined}
                        />
                      );
                    })}
                  </g>
                );
              }),
            )}
          </svg>
          <span key={focus}>{selected.label}</span>
        </div>
        <div>
          {destinations.map(([id, title], i) => (
            <a href={"#" + id} key={id} data-linked={selected.links.includes(i)}>
              {title}
              <Arrow angle={45} />
            </a>
          ))}
        </div>
      </div>
      <div className="connection-caption" role="status">
        <b>{selected.label}</b>
        <p>{selected.text}</p>
      </div>
      <p className="map-note">
        Connections show skills shared with independent work. The six roles with common backend
        responsibilities are grouped here.
      </p>
    </div>
  );
}
