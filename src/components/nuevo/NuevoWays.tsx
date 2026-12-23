"use client";

import { useScheduleCall } from "../ScheduleCallContext";
import ScrubText from "./ScrubText";
import { gsap, useMotion, WIDE } from "./motion";

const project = [
  "Identidad de marca",
  "Sitio web con funcionalidad real",
  "Sistemas y automatizaciones",
  "Contenido para redes",
];

const monthly = [
  "Calendario de contenido",
  "Publicaciones y stories cada mes",
  "Campañas en Meta y Google Ads",
  "Reporte mensual",
];

export default function NuevoWays() {
  const { open } = useScheduleCall();
  const ref = useMotion<HTMLElement>((root) => {
    const [first, second] = gsap.utils.toArray<HTMLElement>("article", root);
    const scrollTrigger = { trigger: first.parentElement, start: "top 90%", end: "top 25%", scrub: true };
    gsap.fromTo(first, { xPercent: 44, rotate: -8 }, { xPercent: 0, rotate: 0, ease: "none", scrollTrigger });
    gsap.fromTo(second, { xPercent: -44, rotate: 7, y: 50 }, { xPercent: 0, rotate: 0, y: 0, ease: "none", scrollTrigger: { ...scrollTrigger } });
  }, WIDE);

  return (
    <section ref={ref} id="formas" className="overflow-hidden px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="nv-title text-4xl uppercase sm:text-6xl">
        <ScrubText text="Dos formas de empezar." />
      </h2>

      <div className="mt-14">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <article className="relative z-10 rounded-xl bg-[#0d0d10] p-8 text-white shadow-2xl sm:p-10">
            <p className="text-xs uppercase tracking-[0.18em] text-white/65">Proyecto completo</p>
            <h3 className="mt-4 text-3xl font-medium leading-tight tracking-tight">Marca, sitio y sistema como una sola pieza.</h3>
            <ul className="mt-8 space-y-3 text-white/80">
              {project.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-white/65">Se cotiza a la medida después de platicarlo.</p>
            <button
              type="button"
              onClick={open}
              className="mt-5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Agenda una llamada →
            </button>
          </article>

          <article className="rounded-xl border border-hairline bg-white p-8 shadow-xl sm:p-10">
            <p className="text-xs uppercase tracking-[0.18em] text-ink-secondary">Paquete mensual</p>
            <h3 className="mt-4 text-3xl font-medium leading-tight tracking-tight">Tus redes activas, mes con mes.</h3>
            <ul className="mt-8 space-y-3 text-ink-secondary">
              {monthly.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-ink-secondary">Tres paquetes; la pauta de anuncios va aparte.</p>
            <a
              href="/creative#paquetes"
              className="mt-5 inline-block rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Ver paquetes →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
