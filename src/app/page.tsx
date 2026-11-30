import PageReveal from "@/components/PageReveal";
import GrainOverlay from "@/components/GrainOverlay";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Films from "@/components/Films";
import Showreel from "@/components/Showreel";
import Videos from "@/components/Videos";
import JazzKabeez from "@/components/JazzKabeez";
import About from "@/components/About";
import Work from "@/components/Work";
import Instagram from "@/components/Instagram";
import Skills from "@/components/Skills";
import Journalism from "@/components/Journalism";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <PageReveal />
      <GrainOverlay />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Films />
        <Showreel />
        <Videos />
        <JazzKabeez />
        <About />
        <Skills />
        <Work />
        <Instagram />
        <Journalism />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
