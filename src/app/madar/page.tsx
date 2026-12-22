import type { Metadata } from "next";
import Footer from "@/components/Footer";
import MadarPage from "@/components/MadarPage";

const title = "مدار | نظام تعليمي للمدارس في قطر — GASMI Ai";
const description =
  "نظام تشغيل مقفل يحوّل جهاز الطالب إلى أداة درس: كتب تمارين يعتمدها المعلّم، ومنصة قطر للتعليم، ولا شيء سواهما.";
const images = [{ url: "/images/madar/home.png", width: 1280, height: 800, alt: "الشاشة الرئيسية لنظام مدار" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/madar" },
  openGraph: { url: "/madar", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Page() {
  return (
    <>
      <MadarPage />
      <Footer />
    </>
  );
}
