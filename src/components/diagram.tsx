import type { CSSProperties } from "react";
import type { Illustration } from "@/content/projects";

// Each block fits a 100 unit square. Its density or displacement follows the experiment.
export function Block({ id, value = 3 }: { id: Illustration; value?: number }) {
  const amount = Math.min(12, Math.max(0, value));
  function lines(count: number, draw: (i: number) => React.ReactNode) {
    return Array.from({ length: count }, (_, i) => (
      <g key={i} className="strand" style={{ "--n": i } as CSSProperties}>
        {draw(i)}
      </g>
    ));
  }
  switch (id) {
    case "signal":
      return lines(20, (i) => (
        <path
          d={
            "M2 50 Q18 " +
            (55 - i * 2) +
            " 28 50 C44 " +
            (-52 + i * 5 + amount) +
            " 57 " +
            (155 - i * 4 - amount) +
            " 74 50 Q86 " +
            (55 - i * 2) +
            " 98 50"
          }
        />
      ));
    case "lungs":
      return [-1, 1].map((side) => (
        <g key={side} transform={"translate(50 0) scale(" + side + " 1)"}>
          {lines(11, (i) => (
            <path
              transform={"translate(23 50) scale(" + (1 - i * 0.076) + ") translate(-23 -50)"}
              d="M5 26C12 -15 46 52 43 82Q42 94 9 75Q0 66 5 26Z"
            />
          ))}
          <path strokeWidth={2 + amount / 3} d="M0 10V39L20 58" />
        </g>
      ));
    case "pipeline":
      return lines(7 + Math.round(amount / 2), (i) => (
        <path d="M4 23 50 3 96 23 50 43Z" transform={"translate(0 " + i * 4.4 + ")"} />
      ));
    case "mail":
      return lines(10, (i) => (
        <path
          d="M7 14 50 45 93 14V39L50 70 7 39Z"
          transform={"translate(0 " + i * (1 + amount / 4) + ")"}
        />
      ));
    case "cross":
      return lines(9, (i) => (
        <path
          d="M36 6H64V36H94V64H64V94H36V64H6V36H36Z"
          transform={
            "translate(50 50) scale(" +
            (1 - i * 0.08) +
            ") rotate(" +
            amount * i +
            ") translate(-50 -50)"
          }
        />
      ));
    case "roster":
      return lines(18, (i) => (
        <path
          strokeWidth={1 + ((i * 7 + amount) % 3)}
          d={"M" + (8 + i * 5) + " 15v" + (55 + (i % 3) * 6)}
        />
      ));
    case "prompt":
      return lines(9, (i) => (
        <path transform={"translate(" + i * 5 + " 0)"} d={"M5 12 " + (43 + amount) + " 50 5 88"} />
      ));
    case "trend":
      return lines(13, (i) => (
        <polyline
          points={
            "4," +
            (58 + i * 2) +
            " 34," +
            (20 + i * 3) +
            " 67," +
            (65 + i * 2) +
            " 96," +
            (8 + i * 3 + amount)
          }
        />
      ));
    case "postings":
      return lines(10, (i) => (
        <rect x={6 + i * 3} y={4 + i * 4} width="58" height={40 + amount} rx="7" />
      ));
    case "commerce":
      return lines(6, (i) => (
        <g transform={"rotate(" + (i * 60 + amount * 6) + " 50 50)"}>
          {lines(5, (j) => (
            <circle cx="50" cy="22" r={16 - j * 2.6} />
          ))}
        </g>
      ));
    case "cycle":
      return lines(19, (i) => (
        <ellipse
          transform={"rotate(" + (i * 10 + amount) + " 50 50)"}
          cx="50"
          cy="50"
          rx={14 + amount * 2}
          ry="46"
        />
      ));
  }
}

export function Diagram({
  id,
  value,
  symbol,
}: {
  id: Illustration;
  value?: number;
  symbol?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="block-art"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <g id={symbol} data-art={id} className="engraving">
        <Block id={id} value={value} />
      </g>
    </svg>
  );
}
