import AnnouncementBar from "@/components/AnnouncementBar";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Projects />
        <Timeline />
        <Background />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
