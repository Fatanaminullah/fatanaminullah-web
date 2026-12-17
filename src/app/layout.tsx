import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { person } from "@/content/site";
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

const title = "Fatan Aminullah, Senior Fullstack Developer";
const description =
  "Senior fullstack developer with seven years of shipping web and mobile products end to end: loyalty platforms, B2B SaaS, e-commerce and logistics. Selected work, experience and CV.";

// Structured data so search engines read the page as one person's profile.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  image: `${siteUrl}/portrait.jpg`,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  sameAs: person.links.map((l) => l.href),
};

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
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e5",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
