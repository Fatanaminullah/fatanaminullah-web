import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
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
  themeColor: "#eef0f6",
};

// Review aid while Fatan picks a palette: ?theme=cobalt|oxblood|forest,
// remembered in localStorage. Remove once a theme is chosen.
const themeScript = `(function(){try{var q=new URLSearchParams(location.search).get("theme");var t=q||localStorage.getItem("theme");if(t&&/^(cobalt|oxblood|forest)$/.test(t)){document.documentElement.dataset.theme=t;localStorage.setItem("theme",t)}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={grotesk.variable} data-theme="cobalt" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
