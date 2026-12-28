"use client";

import { Seal } from "./seal";
import { useState } from "react";
import type { CredentialRecord } from "@/content/profile";
import { External, Plus } from "./marks";

function Credential({ entry }: { entry: CredentialRecord }) {
  const details = [
    entry.issuedDate && "Issued " + entry.issuedDate,
    entry.expirationDate && "Expires " + entry.expirationDate,
    !entry.href && "Verification link unavailable",
    entry.href?.includes("credly.com/users/") && "Issuer profile",
  ]
    .filter(Boolean)
    .join(" · ");
  const record = (
    <span>
      <span className="meta">
        {entry.issuer} · {entry.year}
      </span>
      <strong>{entry.title}</strong>
      {details && <span className="cert-dates">{details}</span>}
    </span>
  );
  return (
    <li>
      {entry.href ? (
        <External href={entry.href}>{record}</External>
      ) : (
        <div className="unavailable">{record}</div>
      )}
    </li>
  );
}

export function Catalogue({ entries }: { entries: CredentialRecord[] }) {
  const [issuer, setIssuer] = useState("");
  const selection = entries.filter((entry) => !issuer || entry.issuer === issuer);
  const issuers = Array.from(new Set(entries.map((entry) => entry.issuer))).sort();
  return (
    <div className="catalogue">
      <div className="subhead meta">
        Certifications <span>{entries.length} records</span>
      </div>
      <Seal entries={entries}>{(entry) => <Credential entry={entry} />}</Seal>
      <details>
        <summary className="meta">
          <span className="show-all">View all {entries.length} records</span>
          <span className="show-less">Close full index</span> <Plus />
        </summary>
        <div className="filters">
          <label className="meta" htmlFor="issuer">
            Issuer
          </label>
          <select id="issuer" value={issuer} onChange={(e) => setIssuer(e.target.value)}>
            <option value="">All issuers</option>
            {issuers.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <span role="status" className="meta">
            {selection.length} of {entries.length}
          </span>
        </div>
        <ul>
          {selection.map((entry) => (
            <Credential key={entry.title} entry={entry} />
          ))}
        </ul>
      </details>
    </div>
  );
}
