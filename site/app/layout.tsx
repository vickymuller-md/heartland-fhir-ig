import type { Metadata } from "next";
import { Sora, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Heartland · FHIR Implementation Guide",
  description:
    "Compare the archived R4 questionnaire with a separate synthetic shift exercise. An educational implementation-support resource pending clinical review.",
  authors: [{ name: "Vicky Muller Ferreira, MD", url: "https://heartlandprotocol.org" }],
  metadataBase: new URL("https://fhir.heartlandprotocol.org"),
  openGraph: {
    title: "Heartland · FHIR Implementation Guide",
    description:
      "Explore the archived draft IG v0.3.0 and a synthetic task coverage example. Clinical validation and EHR integration remain unverified.",
    url: "https://fhir.heartlandprotocol.org",
    siteName: "Heartland FHIR IG",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-terminal font-editorial text-cool antialiased selection:bg-alert/40 selection:text-cool">
        {children}
      </body>
    </html>
  );
}
