import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PROFILE } from "../lib/data";
import "./globals.css";
const sans = localFont({
  src: "../fonts/inter-tight.woff2",
  variable: "--sans",
  weight: "100 900",
});
const serif = localFont({
  src: [
    { path: "../fonts/instrument-serif.woff2", style: "normal" },
    { path: "../fonts/instrument-serif-italic.woff2", style: "italic" },
  ],
  variable: "--serif",
});
const mono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  variable: "--mono",
  weight: "100 800",
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(
    "https://my-portfolio-self-nu-50.vercel.app",
  ),
  icons: { icon: "/icon.svg" },
  title: PROFILE.name + " — " + PROFILE.role,
  description: PROFILE.resumeSummary,
  openGraph: {
    title: PROFILE.name,
    description: PROFILE.role,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};
export const viewport: Viewport = { themeColor: "#f4f2ee" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[sans.variable, serif.variable, mono.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
