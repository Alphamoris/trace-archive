"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  return (
    <button
      className="meta copy-email"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setStatus("Email copied");
        } catch {
          setStatus("Select the address above to copy it");
        }
      }}
    >
      Copy email <span role="status">{status && " · " + status}</span>
    </button>
  );
}
