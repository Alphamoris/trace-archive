import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./cover.css";
import "./chapters.css";
import "./studies.css";
import "./workshop.css";
import "./print.css";

const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2",
  variable: "--archivo",
  weight: "100 900",
  display: "swap",
});

const plex = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
  variable: "--plex",
  weight: "500",
  display: "swap",
});

const title = "Alpha Moris — Dhanush Kumar S · Software Engineer";
const description =
  "Explore The Trace Archive, Dhanush Kumar S’s field notes on backend engineering, AI systems, cloud infrastructure and community.";
export const metadata: Metadata = {
  metadataBase: new URL("https://alphamoris.dev"),
  title,
  description,
  authors: [{ name: "Dhanush Kumar S" }],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", siteName: "The Trace Archive" },
  twitter: { card: "summary_large_image", title, description },
};
export const viewport: Viewport = { themeColor: "#f9efdf" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable + " " + plex.variable}>
      <body>{children}</body>
    </html>
  );
}
