/**
 * Portada anterior de "/" (landing de TWID Development). No se usa en ninguna ruta: se guarda
 * para poder volver a ella. Cómo restaurarla: docs/VERSIONES.md.
 */
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import CTASection from "@/components/CTASection";
import Contact from "@/components/Contact";
import ClosingBanner from "@/components/ClosingBanner";
import Footer from "@/components/Footer";

export default function HomeDevelopment() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="flex-1 bg-dark outline-none">
        <Hero />
        <Projects />
        <About />
        <CTASection />
        <Contact />
        <ClosingBanner />
      </main>
      <Footer />
    </>
  );
}
