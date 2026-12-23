"use client";

import FadeIn from "../FadeIn";
import { gsap, useMotion } from "./motion";

// Cursores con el oficio, no con nombres: así no se inventa gente.
const cursors = [
  { label: "Estrategia", color: "bg-[#fde2dc] text-[#8a2a12]", place: "left-[6%] top-[16%]", delay: "0s" },
  { label: "Diseño", color: "bg-[#e6dcff] text-[#46189c]", place: "right-[10%] top-[10%]", delay: "-2s" },
  { label: "Desarrollo", color: "bg-[#d9e6ff] text-[#12398f]", place: "left-[12%] bottom-[18%]", delay: "-4s" },
  { label: "Contenido", color: "bg-[#d4f4ef] text-[#0c5a4e]", place: "right-[16%] bottom-[24%]", delay: "-6s" },
  { label: "Video", color: "bg-[#dcf5d8] text-[#21601a]", place: "right-[4%] top-[48%]", delay: "-3s" },
  { label: "Tú", color: "bg-[#111111] text-white", place: "left-[46%] bottom-[6%]", delay: "-5s" },
];

export default function NuevoTeam() {
  const ref = useMotion<HTMLElement>((root) => {
    gsap.utils.toArray<HTMLElement>("[data-cursor]", root).forEach((cursor) => {
      gsap.from(cursor, {
        x: () => (cursor.offsetLeft < root.clientWidth / 2 ? -240 : 240),
        y: 140,
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: { trigger: root, start: "top 90%", end: "center 55%", scrub: true },
      });
    });
  });

  return (
    <section ref={ref} id="nosotros" className="relative overflow-hidden px-5 py-32 text-center sm:px-8 lg:py-48">
      {cursors.map((cursor) => (
        <span key={cursor.label} data-cursor aria-hidden className={`pointer-events-none absolute ${cursor.place}`}>
        <span className="nv-float block" style={{ animationDelay: cursor.delay }}>
          <svg viewBox="0 0 16 16" className="h-4 w-4 text-ink/50" fill="currentColor">
            <path d="M1 1l5 14 2.5-5.5L14 7z" />
          </svg>
          <span className={`ml-3 block rounded-md px-3 py-1 text-xs font-medium ${cursor.color}`}>{cursor.label}</span>
        </span>
        </span>
      ))}

      <FadeIn className="relative">
        <p className="text-xs uppercase tracking-[0.18em] text-ink-secondary">Nosotros</p>
        <h2 className="nv-title mt-5 text-5xl sm:text-7xl">Somos TWID.</h2>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-ink-secondary">
          Un estudio chico que se encarga del recorrido completo de tu marca, para que tú te enfoques en tus clientes.
        </p>
        <a
          href="/creative#nosotros"
          className="mt-8 inline-block rounded-full bg-dark px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Conócenos →
        </a>
      </FadeIn>
    </section>
  );
}
