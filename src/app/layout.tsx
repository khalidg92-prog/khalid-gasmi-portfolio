import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cairo, IBM_Plex_Sans_Arabic, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { countByTrack, projects } from "@/data/projects";
import { CONTACT, SITE_URL } from "@/data/site";
import { LANG_BOOT_SCRIPT } from "@/lib/lang-boot";

const cairo = Cairo({ variable: "--nf-cairo", subsets: ["arabic", "latin"], display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--nf-plex-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({ variable: "--nf-space-grotesk", subsets: ["latin"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--nf-jetbrains-mono", subsets: ["latin"], display: "swap" });
// English display headings (editorial serif).
const playfair = Playfair_Display({ variable: "--nf-playfair", subsets: ["latin"], display: "swap" });

const title = "KHALID GASMI | خاليد كاسمي — Inventor & Full-Stack AI Architect";
const description =
  `Inventor, embedded systems engineer and full-stack AI architect in Doha, Qatar — ${projects.length}+ projects including ${countByTrack("hardware")}+ hardware R&D inventions, multi-agent AI platforms like the J ONE Virtual AI Office, PropTech and e-commerce systems. | مخترع ومهندس أنظمة مدمجة ومعماري برمجيات الذكاء الاصطناعي في قطر.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Khalid Gasmi Portfolio",
  authors: [{ name: "Khalid Gasmi", url: SITE_URL }],
  creator: "Khalid Gasmi",
  keywords: [
    "Khalid Gasmi",
    "خاليد كاسمي",
    "Qatar",
    "Doha",
    "Inventor",
    "Embedded Systems",
    "IoT",
    "Full-Stack AI Architect",
    "AI Agents",
    "Multi-Agent AI",
    "J ONE Virtual AI Office",
    "PropTech",
    "Next.js",
    "Supabase",
    "Hardware R&D",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Khalid Gasmi — خاليد كاسمي",
    title,
    description,
    locale: "ar_QA",
    alternateLocale: ["en_US"],
    firstName: "Khalid",
    lastName: "Gasmi",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0c0e11",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Khalid Gasmi",
  alternateName: "خاليد كاسمي",
  url: SITE_URL,
  email: `mailto:${CONTACT.email}`,
  jobTitle: "Inventor, Embedded Systems Engineer & Full-Stack AI Architect",
  address: { "@type": "PostalAddress", addressLocality: "Doha", addressCountry: "QA" },
  knowsLanguage: ["ar", "en", "fr", "es"],
  knowsAbout: ["Embedded Systems", "IoT", "AI Agents", "Next.js", "Supabase", "Cybersecurity", "Data Analysis"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${plexArabic.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${playfair.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body className="circuit-grid antialiased selection:bg-accent selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <ToastProvider>{children}</ToastProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
