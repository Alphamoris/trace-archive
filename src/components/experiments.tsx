import { useState } from "react";
import { useRecord } from "./trace";
import type { Illustration } from "@/content/projects";

function Medico() {
  const record = useRecord();
  const [revision, setRevision] = useState(1);
  const [read, setRead] = useState(1);
  function show(version: number, snapshot: number) {
    setRevision(version);
    setRead(snapshot);
    record(
      "cross",
      version === snapshot ? "Both up to date" : "REST behind by " + (version - snapshot),
      version - snapshot + 1,
    );
  }
  return (
    <>
      <div className="records">
        <div>
          REST snapshot <b>v{read}</b>
        </div>
        <div>
          WebSocket <b>v{revision}</b>
        </div>
      </div>
      <div className="controls">
        <button onClick={() => show(revision + 1, read)}>Edit record</button>
        <button onClick={() => show(revision, revision)}>Fetch again</button>
      </div>
      <output>
        {read === revision
          ? "Both views show the latest revision."
          : "The stream pushed the change. REST needs another request."}
      </output>
    </>
  );
}
function Roster() {
  const record = useRecord();
  const [month, setMonth] = useState("03");
  const [counts, setCounts] = useState<Record<string, number>>({ "03": 1 });
  const n = counts[month] ?? 0;
  function issue(m: string) {
    const next = (counts[m] ?? 0) + 1;
    setMonth(m);
    setCounts({ ...counts, [m]: next });
    record("roster", "P2025" + m + String(next).padStart(3, "0"), next + Number(m));
  }
  return (
    <>
      <div className="ticket">
        P<span>2025</span>
        <b>{month}</b>
        {String(n).padStart(3, "0")}
      </div>
      <div className="meta">Prefix · Year · Month · Sequence</div>
      <div className="controls">
        {["03", "04"].map((m) => (
          <button key={m} onClick={() => issue(m)}>
            Admit in {m === "03" ? "March" : "April"}
          </button>
        ))}
      </div>
      <output>Each month keeps its own sequence. This is sample ID {n}.</output>
    </>
  );
}
function Terminal() {
  const record = useRecord();
  const [line, setLine] = useState(0);
  const responses = [
    "Waiting for a command…",
    "Rate limited → switched model. History retained.",
    "Exit intent → request_feedback()",
    "Feedback logged → session closed.",
  ];
  function send(n: number) {
    setLine(n);
    record(
      "prompt",
      ["Session started", "Fallback model", "Feedback requested", "Session closed"][n],
      n * 3,
    );
  }
  return (
    <>
      <div className="terminal" role="status">
        &gt; {responses[line]}
        <i />
      </div>
      <div className="controls">
        {line < 2 ? (
          <>
            <button onClick={() => send(1)}>Hit rate limit</button>
            <button onClick={() => send(2)}>“I’m all done”</button>
          </>
        ) : (
          <button onClick={() => send(line === 2 ? 3 : 0)}>
            {line === 2 ? "“That helped”" : "New session"}
          </button>
        )}
      </div>
    </>
  );
}
function Trends() {
  const record = useRecord();
  const [hour, setHour] = useState(0);
  const counts = [
    [18, 11, 8],
    [11, 9, 20],
    [9, 22, 13],
  ];
  return (
    <>
      <div className="records">
        {["#AI", "#AWS", "#Dev"].map((name, i) => (
          <div key={name}>
            {name}
            <b>{counts[hour][i]}</b>
            <div className="bar">
              <i style={{ width: counts[hour][i] * 4 + "%" }} />
              <i style={{ width: (counts[hour - 1]?.[i] ?? 0) * 4 + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <div className="controls">
        {counts.map((_, h) => (
          <button
            key={h}
            aria-pressed={h === hour}
            onClick={() => {
              setHour(h);
              record("trend", "Snapshot at " + (10 + h) + ":00", h * 4);
            }}
          >
            {10 + h}:00
          </button>
        ))}
      </div>
      <output>
        Mentions at {10 + hour}:00 in orange
        {hour ? ". The thin line retains the previous hour." : ". Choose a later hour to compare."}
      </output>
    </>
  );
}
function Vacancies() {
  const record = useRecord();
  const [join, setJoin] = useState(false);
  const jobs = ["Python · Chennai", "Python · Chennai", "SRE · Pune"];
  return (
    <>
      <ul className="listings">
        {(join ? [...new Set(jobs)] : jobs).map((job, i) => (
          <li key={i}>
            {job} <span className="meta">{join ? (i ? "C" : "A + B") : ["A", "B", "C"][i]}</span>
          </li>
        ))}
      </ul>
      <div className="controls">
        <button
          onClick={() => {
            setJoin(!join);
            record("postings", join ? "3 raw vacancies" : "2 distinct jobs", join ? 3 : 2);
          }}
        >
          {join ? "Split sources" : "Merge duplicates"}
        </button>
        <span>{join ? 2 : 3} listings</span>
      </div>
      <output>In this example, boards A and B share one employer’s vacancy.</output>
    </>
  );
}
function Services() {
  const record = useRecord();
  const [versions, setVersions] = useState([1, 1, 1]);
  return (
    <>
      <div className="records">
        {["Cart", "Orders", "Catalog"].map((name, i) => (
          <button
            key={name}
            onClick={() => {
              const updated = versions.map((v, j) => (i === j ? v + 1 : v));
              setVersions(updated);
              record("commerce", name + " v" + updated[i], updated[i] + i);
            }}
          >
            {name}
            <b key={versions[i]}>v{versions[i]}</b>Deploy ↑
          </button>
        ))}
      </div>
      <output>Release a service. The others keep running at their existing versions.</output>
    </>
  );
}
function Pickup() {
  const record = useRecord();
  const [device, setDevice] = useState("Phone");
  const [day, setDay] = useState("");
  function select(item: string, slot: string) {
    setDevice(item);
    setDay(slot);
    record(
      "cycle",
      item + " · " + (slot || "classified"),
      (item === "Phone" ? 0 : 4) + ["", "Tue", "Thu"].indexOf(slot) + 1,
    );
  }
  return (
    <>
      <div className="controls">
        {["Phone", "Monitor"].map((item) => (
          <button key={item} aria-pressed={device === item} onClick={() => select(item, "")}>
            {item}
          </button>
        ))}
      </div>
      <div className="ticket">{device === "Phone" ? "Mobile" : "Display"}</div>
      <div className="controls">
        {["Tue", "Thu"].map((d) => (
          <button key={d} aria-pressed={day === d} onClick={() => select(device, d)}>
            {d} pickup
          </button>
        ))}
      </div>
      <output>
        {day
          ? device + " → " + day + " pickup. Example only, no booking made."
          : "Pick a sample collection day."}
      </output>
    </>
  );
}
export default function Experiment({ id }: { id: Illustration }) {
  switch (id) {
    case "cross":
      return <Medico />;
    case "roster":
      return <Roster />;
    case "prompt":
      return <Terminal />;
    case "trend":
      return <Trends />;
    case "postings":
      return <Vacancies />;
    case "commerce":
      return <Services />;
    case "cycle":
      return <Pickup />;
  }
}
