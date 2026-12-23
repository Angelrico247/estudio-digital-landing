"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import FadeIn from "../FadeIn";
import { imageUrl, portfolio, type PortfolioProject } from "@/data/site";
import { pieceCount } from "./media";
import { gsap, useMotion } from "./motion";

// `loading` evita que, al descargar la ficha, se muestre el loading.tsx y se pierda el scroll.
const CreativeProjectModal = dynamic(() => import("../creative/CreativeProjectModal"), { loading: () => null });

export default function NuevoWork() {
  const [active, setActive] = useState<PortfolioProject | null>(null);
  const ref = useMotion<HTMLElement>((root) => {
    gsap.utils.toArray<HTMLElement>("[data-frame]", root).forEach((frame) => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(14% 10% 14% 10% round 8px)" },
        { clipPath: "inset(0% 0% 0% 0% round 8px)", ease: "none", scrollTrigger: { trigger: frame, start: "top 95%", end: "top 50%", scrub: true } }
      );
      gsap.fromTo(
        frame.querySelector("[data-parallax]"),
        { yPercent: -7 },
        { yPercent: 7, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });
  });

  return (
    <section ref={ref} id="trabajo" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="nv-title text-4xl sm:text-6xl">Trabajo seleccionado</h2>
        <a href="/creative#proyectos" className="nv-link">
          <span>Ver TWID Creative</span>
          <span aria-hidden>→</span>
        </a>
      </div>

      <ul className="mt-14 grid gap-x-4 gap-y-12 md:grid-cols-2">
        {portfolio.map((project, i) => {
          const count = pieceCount(project.name);
          return (
            <li key={project.name}>
              <FadeIn delay={(i % 2) * 100}>
                <button type="button" onClick={() => setActive(project)} aria-haspopup="dialog" className="group block w-full text-left">
                  <span data-frame className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-[#0c0c14]">
                    <span data-parallax className="absolute inset-x-0 -inset-y-[8%]">
                    <Image
                      src={project.image ?? imageUrl(project.imageSeed, 900, 675)}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                    </span>
                  </span>
                  <span className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="text-2xl font-medium tracking-tight">{project.name}</span>
                    <span className="text-2xl font-medium tracking-tight">{count > 0 ? count : "Web"}</span>
                  </span>
                  <span className="mt-1 flex justify-between gap-4 text-sm text-ink-secondary">
                    <span>
                      {project.category} · {project.kind === "cliente" ? "Cliente" : "Proyecto concepto"}
                    </span>
                    <span className="text-right">{count > 0 ? "piezas de redes diseñadas" : "sitio publicado"}</span>
                  </span>
                </button>
              </FadeIn>
            </li>
          );
        })}
      </ul>

      {active && <CreativeProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
