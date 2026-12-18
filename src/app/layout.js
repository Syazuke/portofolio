import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = "Fariz Alwasi, Web Developer";
const description = site.description;

export const metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title,
  description,
  ...(siteUrl
    ? {
        openGraph: {
          title,
          description,
          url: siteUrl,
          siteName: "Fariz Alwasi",
          type: "website",
          images: [
            {
              url: "/work/og.png",
              width: 1200,
              height: 630,
              alt: "DKM Ayatul Muthmainnah portal home with the Zakat and Sekolah service cards",
            },
          ],
        },
      }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
