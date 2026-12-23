"use client";

import Image from "next/image";
import FadeIn from "../FadeIn";
import { gsap, useMotion } from "./motion";
import { wall } from "./media";

const images = wall(48);
const COLS = 24;
const ROWS = 18;

// Las miniaturas que caen sobre dos aros entrelazados (el logo de TWID) son las que se encienden.
const rings = [
  { x: 13.5, y: 6 },
  { x: 18.5, y: 6 },
];
const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS;
  const y = Math.floor(i / COLS);
  const ring = rings.findIndex((r) => Math.abs(Math.hypot(x - r.x, y - r.y) - 4) < 0.62);
  return {
    src: images[(i * 7) % images.length],
    lit: ring >= 0,
    tint: ring === 0 ? "bg-[#8b3dff]/70" : "bg-[#2563ff]/70",
  };
});

const steps = [
  { title: "Estrategia", text: "Partimos de tu negocio y de a quién le quieres hablar." },
  { title: "Diseño", text: "Una línea visual clara para marca, redes y sitio." },
  { title: "Desarrollo", text: "Código a la medida, con la funcionalidad que tu operación necesita." },
  { title: "Publicado", text: "Lo dejamos funcionando y lo mantenemos vivo." },
];

export default function NuevoMethod() {
  const ref = useMotion<HTMLElement>((root) => {
    gsap.fromTo(
      root.querySelectorAll("[data-lit]"),
      { opacity: 0.14, scale: 0.7 },
      {
        opacity: 1,
        scale: 1,
        ease: "none",
        stagger: { each: 0.05, from: "random" },
        scrollTrigger: { trigger: root.querySelector("[data-wall]"), start: "top 75%", end: "bottom bottom", scrub: true },
      }
    );
  });

  return (
    <section ref={ref} id="metodo" className="bg-[#08080a] text-white">
      <div data-wall className="relative h-[240vh] motion-reduce:h-auto">
        <div className="sticky top-0 flex h-screen flex-col justify-end overflow-hidden motion-reduce:relative">
          <div aria-hidden className="absolute left-[-70%] top-0 grid w-[180%] grid-cols-[repeat(24,minmax(0,1fr))] gap-1 md:left-0 md:w-full">
            {tiles.map((tile, i) => (
              <span
                key={i}
                data-lit={tile.lit || undefined}
                className={`relative block aspect-square overflow-hidden rounded-[2px] ${tile.lit ? "" : "opacity-[0.14]"}`}
              >
                <Image src={tile.src} alt="" fill sizes="64px" className="object-cover" />
                {tile.lit && <span className={`absolute inset-0 ${tile.tint}`} />}
              </span>
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(20deg,#08080a_28%,rgba(8,8,10,0.6)_45%,transparent_65%)]" />

          <div className="relative px-5 pb-16 sm:px-8">
            <p className="text-xs uppercase tracking-[0.18em] text-white/75">Método</p>
            <h2 className="nv-title mt-6 max-w-[16ch] text-4xl uppercase sm:text-6xl">De lo que eres a cómo te ven.</h2>
          </div>
        </div>
      </div>

      <ol className="grid gap-8 px-5 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:pb-32">
        {steps.map((step, i) => (
          <li key={step.title}>
            <FadeIn delay={i * 100} className="border-t border-white/30 pt-5">
              <span className="text-sm text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-white/75">{step.text}</p>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  );
}
