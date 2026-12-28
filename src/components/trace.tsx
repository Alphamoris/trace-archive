"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { Illustration } from "@/content/projects";

export type Impression = { id: Illustration; result: string; value: number };
type RecordTrace = (id: Illustration, result: string, value: number) => void;
const PrintContext = createContext<Impression[]>([]);
const RecordContext = createContext<RecordTrace | null>(null);

export function TracePress({ children }: { children: ReactNode }) {
  const [print, setPrint] = useState<Impression[]>([]);
  const record = useCallback<RecordTrace>((id, result, value) => {
    setPrint((previous) => [...previous.filter((mark) => mark.id !== id), { id, result, value }]);
  }, []);
  return (
    <RecordContext.Provider value={record}>
      <PrintContext.Provider value={print}>{children}</PrintContext.Provider>
    </RecordContext.Provider>
  );
}

export function useRecord() {
  const record = useContext(RecordContext);
  if (!record) throw Error("Missing TracePress");
  return record;
}

export function usePrint() {
  return useContext(PrintContext);
}

export function ProofLink({ id }: { id: Illustration }) {
  const print = usePrint();
  const mark = print.find((row) => row.id === id);
  return (
    <div className="proof-link meta">
      {mark ? (
        <a href="#print">
          On your print · {print.length} {print.length === 1 ? "study" : "studies"} ↗
        </a>
      ) : (
        "Try it to add a mark to your print"
      )}
    </div>
  );
}
