import AnnouncementBar from "@/components/AnnouncementBar";
import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import WhatsAppFab from "@/components/WhatsAppFab";
import ContactSection from "@/components/taameer/ContactSection";
import Header from "@/components/taameer/Header";
import Hero from "@/components/taameer/Hero";
import MetricsStrip from "@/components/taameer/MetricsStrip";
import PillarsSection from "@/components/taameer/PillarsSection";
import ProjectsSection from "@/components/taameer/ProjectsSection";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <MetricsStrip />
        <PillarsSection />
        <Services />
        <Skills />
        <ProjectsSection />
        <Timeline />
        <Background />
        <ContactSection />
      </main>
      <Footer fabSpace />
      <WhatsAppFab />
    </>
  );
}
