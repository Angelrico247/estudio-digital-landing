import type { Metadata } from "next";
import Contact from "@/components/Contact";
import NuevoHeader from "@/components/nuevo/NuevoHeader";
import NuevoHero from "@/components/nuevo/NuevoHero";
import NuevoWhy from "@/components/nuevo/NuevoWhy";
import NuevoTouchpoints from "@/components/nuevo/NuevoTouchpoints";
import NuevoWork from "@/components/nuevo/NuevoWork";
import NuevoMethod from "@/components/nuevo/NuevoMethod";
import NuevoTeam from "@/components/nuevo/NuevoTeam";
import NuevoWays from "@/components/nuevo/NuevoWays";
import NuevoFooter from "@/components/nuevo/NuevoFooter";
import NuevoShowcase from "@/components/nuevo/NuevoShowcase";
import NuevoMarquee from "@/components/nuevo/NuevoMarquee";
import NuevoClosing from "@/components/nuevo/NuevoClosing";
import SmoothScroll from "@/components/nuevo/SmoothScroll";
import { site, localSeo } from "@/data/site";
import "./home.css";

const title = `${site.name} | Branding, sitios web y sistemas a la medida en ${localSeo.city}`;
const description =
  "Estudio creativo y de desarrollo en Guadalajara: identidad de marca, redes sociales, sitios web y sistemas a la medida, de principio a fin.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function Home() {
  return (
    <div className="nuevo flex-1">
      <SmoothScroll />
      <NuevoHeader />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <NuevoHero />
        <NuevoWhy />
        <NuevoShowcase />
        <NuevoTouchpoints />
        <NuevoMarquee />
        <NuevoWork />
        <NuevoMethod />
        <NuevoTeam />
        <NuevoWays />
        <NuevoClosing />
        <Contact />
      </main>
      <NuevoFooter />
    </div>
  );
}
