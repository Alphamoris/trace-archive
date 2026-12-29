import Image from "next/image";
import { useId } from "react";
import { postmarkPeaks, stampPath, type Print } from "@/content/guestbook";

export function PrintArt({ print }: { print: Print }) {
  return <Image src={stampPath(print)} width={583} height={887} alt="" unoptimized />;
}

export function Postmark() {
  return (
    <svg
      aria-hidden="true"
      className="postmark"
      viewBox="0 0 184 100"
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
    >
      <g className="cancel">
        {[33, 44, 55, 66].map((y) => (
          <path key={y} d={"M2 " + y + "q10 -8 22 0 t22 0 t22 0 t22 0"} />
        ))}
      </g>
      <g transform="translate(135 50)">
        <circle r="45" strokeWidth="3" />
        <circle r="39" strokeDasharray="1.5 3.5" />
        <circle cx="14" cy="-15" r="6" fill="currentColor" />
        <path d={postmarkPeaks} />
        <text
          x="0"
          y="23"
          textAnchor="middle"
          stroke="none"
          fill="currentColor"
          fontSize="11"
          fontWeight="750"
          letterSpacing="1.4"
        >
          ALPINE
        </text>
      </g>
    </svg>
  );
}

const flight = "M-30 122 C77 18 152 167 270 63 C336 5 230 -5 231 47 S390 102 459 60 Q533 15 620 10";

export function PostalFlight() {
  const trail = useId();
  return (
    <svg className="postal-flight" aria-hidden="true" viewBox="0 0 560 180" fill="none">
      <defs>
        <mask id={trail}>
          <path d={flight} pathLength="1" stroke="white" strokeWidth="5" strokeDasharray="1">
            <animate attributeName="stroke-dashoffset" from="1" to="0" dur="1.35s" fill="freeze" />
          </path>
        </mask>
      </defs>
      <circle cx="399" cy="102" r="38" fill="#ff9358" />
      <path fill="#b9d3cd" d="m0 107 48-26 61 35 26-10 39 18 33-13 33 22 59-44 35 18 17-11 69 33 47-39 27 8 66-31v113H0Z" />
      <path fill="#679894" d="M0 133 120 77l30 20 10-4 72 52 39-19 44 12 65-40 20 7 53-43 41 34 20-7 46 22v69H0Z" />
      <path fill="#fffcf2" d="m78 97 42-20 30 20-21-5-4 9-10-10-19 10 8-9Zm330 1 45-36 41 34-31-13-5 11-13-17-4 11-7-3Z" />
      <path fill="#265352" d="m0 96 54 19 12-4 65 26 47-5 59 23 61-15 26 4 27-3 87-28 18 2 64-26 40 15v76H0Z" />
      <path fill="#132f37" d="m0 124 37 12 39 5 46 15 37-3 44 10 52-3 23 7 87-12 51 2 39-17 41-5 64-16v61H0Z" />
      {[12, 37, 51, 68, 90, 107, 447, 472, 502, 521, 547].map((x, i) => (
        <path key={x} fill="#132f37" transform={"translate(" + x + " " + (132 + Math.min(x, 560 - x) / 4) + ") scale(" + (1 - (i % 3) * 0.24) + ")"}
          d="M0-43 -7-25h4l-7 13h5l-8 14h26L5-12h5L3-25h4Z" />
      ))}
      <path d={flight} mask={"url(#" + trail + ")"} stroke="#a13314" strokeWidth="1.6" strokeDasharray="4 5" />
      <g>
        <animateMotion path={flight} dur="1.35s" rotate="auto" fill="freeze" />
        <path d="M27 0-21-16l8 14-7 16Z" fill="#ec592c" stroke="#82381f" strokeLinejoin="round" />
        <path d="M27 0-13-2l-8-14Z" fill="#fff9e7" stroke="#82381f" strokeLinejoin="round" />
        <path d="M27 0-13-2l-7 16 11-10Z" fill="#98351b" />
      </g>
    </svg>
  );
}
