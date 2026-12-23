"use client";

import { useScheduleCall } from "../ScheduleCallContext";
import { gsap, useMotion } from "./motion";

const headline = ["Diseñamos", "cómo", "se", "ven", "las", "marcas."];

export default function NuevoHero() {
  const { open } = useScheduleCall();
  const ref = useMotion<HTMLElement>((root) => {
    gsap.to(root.querySelector("[data-content]"), {
      yPercent: -18,
      opacity: 0.1,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section
      ref={ref}
      id="inicio"
      className="nv-hero-bg nv-grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden text-white"
    >
      <div
        aria-hidden
        className="animate-drift-orb-a pointer-events-none absolute -right-[10%] -top-[20%] h-[70vw] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(139,61,255,0.45),transparent)]"
      />
      <div
        aria-hidden
        className="animate-drift-orb-b pointer-events-none absolute left-[25%] top-[25%] h-[55vw] w-[55vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,168,255,0.22),transparent)]"
      />

      <div data-content className="relative z-10 px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
        <p className="text-xs uppercase tracking-[0.18em] text-white/75">Estudio creativo y de desarrollo</p>

        <h1 className="nv-title mt-5 max-w-[11ch] text-[clamp(3rem,9vw,7.5rem)]">
          <span className="sr-only">Two Worlds In Design, estudio creativo y de desarrollo en Guadalajara. </span>
          {headline.map((word, i) => (
            <span key={word}>
              <span className="nv-word" style={{ animationDelay: `${150 + i * 110}ms` }}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              De la identidad a las redes, el sitio y el sistema detrás. Un solo equipo en Guadalajara, de principio a
              fin.
            </p>
            <div className="mt-8 flex flex-wrap gap-8">
              <button type="button" onClick={open} className="nv-link">
                <span>Agenda una llamada</span>
                <span aria-hidden>→</span>
              </button>
              <a href="#trabajo" className="nv-link text-white/75 hover:text-white">
                <span>Ver el trabajo</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>

          <a href="#por-que" className="hidden items-center gap-3 text-sm text-white/80 sm:flex">
            Explora
            <span aria-hidden className="flex h-7 w-5 justify-center rounded-full border border-white/70 pt-1.5">
              <span className="animate-scroll-line h-2 w-px bg-white" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
