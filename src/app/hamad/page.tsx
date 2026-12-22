import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HamadPage from "@/components/HamadPage";

const title = "لغة حمد البرمجية | لغة أنظمة عربية النحو — GASMI Ai";
const description =
  "لغة برمجة عربية النحو تُترجم إلى C، يرفض مترجمها كل برنامج معزول يحاول الوصول إلى الشبكة أو الملفات.";
const images = [{ url: "/images/hamad/logo.png", width: 640, height: 640, alt: "الشعار الهندسي للغة حمد" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/hamad" },
  openGraph: { url: "/hamad", title, description, images },
  twitter: { card: "summary", title, description, images },
};

export default function Page() {
  return (
    <>
      <HamadPage />
      <Footer />
    </>
  );
}
