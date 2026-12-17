import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "./globals.css";

const display = Funnel_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display-face",
  display: "optional",
});

const sans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "optional",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://fatanaminullah.com";

const title = "Fatan Aminullah, Senior Fullstack Developer in Jakarta";
const description =
  "Fatan Aminullah is a senior fullstack developer in Jakarta with seven years of shipping web and mobile products end to end: loyalty platforms, SaaS, e-commerce and logistics systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Fatan Aminullah",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
