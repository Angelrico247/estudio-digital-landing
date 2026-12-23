import Link from "next/link";
import { site } from "@/data/site";
import ScrubText from "./ScrubText";

const links = [
  { label: "TWID Creative", href: "/creative" },
  { label: "Aviso de Privacidad", href: "/aviso-de-privacidad" },
  { label: "Términos y Condiciones", href: "/terminos" },
  { label: "Accesibilidad", href: "/accesibilidad" },
];

export default function NuevoFooter() {
  return (
    <footer className="bg-[#07071a] px-5 pb-8 pt-20 text-white sm:px-8">
      <p className="nv-title max-w-[14ch] text-4xl sm:text-6xl">
        <ScrubText text="Hablemos. Queremos escuchar tu idea." />
      </p>
      <p className="nv-title mt-20 text-[clamp(2.5rem,9vw,8rem)]">Two Worlds In Design</p>
      <div className="mt-12 flex flex-wrap justify-between gap-6 border-t border-white/20 pt-8 text-sm text-white/75">
        <p>
          <a href={`mailto:${site.email}`} className="hover:text-white">
            {site.email}
          </a>
          <br />
          {site.location}
        </p>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-8 text-xs text-white/60">
        © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
