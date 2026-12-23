"use client";

import { useState } from "react";
import { portfolio } from "@/data/site";

export default function NuevoMarquee() {
  const [paused, setPaused] = useState(false);
  // La lista va dos veces para que la vuelta no se note; la copia se oculta a lectores de pantalla.
  const copies = [false, true];

  return (
    <section aria-label="Proyectos concepto" className="overflow-hidden py-14">
      <div className="nv-marquee flex w-max" data-paused={paused}>
        {copies.map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0 items-center gap-16 pr-16">
            {portfolio.map((project) => (
              <li key={project.name} className="whitespace-nowrap text-2xl font-medium tracking-tight text-ink/45 sm:text-3xl">
                {project.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="mt-6 flex justify-between px-5 text-xs text-ink-secondary sm:px-8">
        <span>Proyectos concepto</span>
        <button type="button" onClick={() => setPaused((value) => !value)} className="underline underline-offset-4 motion-reduce:hidden">
          {paused ? "Reanudar" : "Pausar"}
        </button>
      </div>
    </section>
  );
}
