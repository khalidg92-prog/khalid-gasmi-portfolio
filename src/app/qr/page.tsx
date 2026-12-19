import type { Metadata } from "next";
import Footer from "@/components/Footer";
import QrCard, { QrPageHeader } from "@/components/QrCard";
import { projects } from "@/data/projects";
import {
  PORTFOLIO_URL,
  QR_DARK,
  QR_LIGHT,
  QR_PNG_PATH,
  QR_SVG_PATH,
  createPortfolioQr,
  qrPathData,
  totalModules,
} from "@/lib/qr";

const title = "Portfolio QR Card — KHALID GASMI | Innovation Lab";
const description =
  "Scan or download a genuine QR code (error correction H) for Khalid Gasmi's portfolio at khalid-gasmi.vercel.app, as a 2048×2048 PNG or an SVG.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/qr" },
  openGraph: { url: "/qr", title, description },
  twitter: { title, description },
};

export default function QrPage() {
  // Rendered at build time: the matrix comes from the qrcode encoder, not from the client.
  const matrix = createPortfolioQr();

  return (
    <>
      <main className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 lg:px-8">
        <QrPageHeader />
        <div className="mt-12">
          <QrCard
            pathData={qrPathData(matrix)}
            modules={totalModules(matrix)}
            dark={QR_DARK}
            light={QR_LIGHT}
            url={PORTFOLIO_URL}
            projectCount={projects.length}
            pngHref={QR_PNG_PATH}
            svgHref={QR_SVG_PATH}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
