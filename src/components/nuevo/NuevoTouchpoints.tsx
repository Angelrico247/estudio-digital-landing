"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../creative/usePrefersReducedMotion";
import { useQuoteModal } from "../QuoteModalContext";
import { piece } from "./media";
import { gsap, useMotion, WIDE } from "./motion";

type Card = { title: string; quote: string; height: string; images: string[] };

// Tres columnas con alturas distintas para armar el mosaico.
const columns: Card[][] = [
  [
    {
      title: "Branding",
      quote: "Diseño de Contenido",
      height: "h-[420px]",
      images: [piece("VOLUME", "post-01"), piece("Terra Inmobiliaria", "b6-"), piece("Tertulia GDL", "post-05")],
    },
    {
      title: "Contenido",
      quote: "Diseño de Contenido",
      height: "h-[360px]",
      images: [piece("Dental Clinic", "c2-1"), piece("VOLUME", "c3-2"), piece("Tertulia GDL", "c4-1")],
    },
  ],
  [
    {
      title: "Producción de video",
      quote: "Producción de Video",
      height: "h-[260px]",
      images: ["/studio-video-editing.jpg"],
    },
    {
      title: "Sitios web",
      quote: "Desarrollo Web",
      height: "h-[520px]",
      images: ["/portfolio-realstate.png", "/portfolio-volume.png", "/portfolio-dental.png", "/portfolio-rentalcars.png"],
    },
  ],
  [
    {
      title: "Sistemas y automatización",
      quote: "Automatización",
      height: "h-[300px]",
      images: ["/studio-workstation.jpg"],
    },
    {
      title: "Redes sociales",
      quote: "Gestión de Redes Sociales",
      height: "h-[480px]",
      images: [
        piece("MovIng", "mockup-perfil"),
        piece("Terra Inmobiliaria", "mockup-1"),
        piece("Tertulia GDL", "mockup-feed"),
      ],
    },
  ],
];

function TouchCard({ card, delay, paused }: { card: Card; delay: number; paused: boolean }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const { open } = useQuoteModal();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || card.images.length < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % card.images.length), 2800 + delay);
    return () => clearTimeout(timer);
  }, [index, paused, visible, delay, card.images.length]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => open({ brand: "creative", type: "servicio", selection: card.quote })}
      className={`group relative block w-full overflow-hidden rounded-lg bg-[#0c0c14] text-left ${card.height}`}
    >
      {card.images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className={`object-cover transition-[opacity,transform] duration-1000 group-hover:scale-105 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <span className="absolute left-3 top-3 rounded-full bg-dark/80 px-4 py-2 text-base font-medium text-white backdrop-blur-md">
        {card.title}
      </span>
      <span className="sr-only">: cotizar este servicio</span>
    </button>
  );
}

export default function NuevoTouchpoints() {
  const reducedMotion = usePrefersReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const paused = reducedMotion || userPaused;
  const ref = useMotion<HTMLElement>((root) => {
    const grid = root.querySelector("[data-grid]");
    const [left, middle, right] = gsap.utils.toArray<HTMLElement>("[data-column]", root);
    const enter = { trigger: grid, start: "top bottom", end: "top 25%", scrub: true };
    const travel = { trigger: grid, start: "top bottom", end: "bottom top", scrub: true };
    gsap.from(left, { x: -110, ease: "power1.out", scrollTrigger: enter });
    gsap.from(right, { x: 110, ease: "power1.out", scrollTrigger: { ...enter } });
    gsap.fromTo(left, { y: 60 }, { y: -40, ease: "none", scrollTrigger: travel });
    gsap.fromTo(middle, { y: 150 }, { y: -40, ease: "none", scrollTrigger: { ...travel } });
    gsap.fromTo(right, { y: 90 }, { y: -40, ease: "none", scrollTrigger: { ...travel } });
  }, WIDE);

  return (
    <section
      ref={ref}
      id="servicios"
      className="overflow-hidden bg-[linear-gradient(180deg,#4c3aa8_0px,#b9b2e4_300px,var(--nv-mist)_620px)] px-5 pb-24 pt-20 sm:px-8"
    >
      <h2 className="nv-title mb-14 text-center text-[clamp(2.25rem,7vw,5.5rem)] uppercase text-white">
        En cada punto de contacto
      </h2>

      <div data-grid className="grid gap-4 md:grid-cols-3">
        {columns.map((column, c) => (
          <div key={c} data-column className={`flex flex-col gap-4 ${c === 1 ? "md:-mt-10" : ""}`}>
            {column.map((card, r) => (
              <TouchCard key={card.title} card={card} delay={c * 350 + r * 500} paused={paused} />
            ))}
          </div>
        ))}
      </div>

      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setUserPaused((value) => !value)}
          className="mt-6 text-sm text-ink-secondary underline underline-offset-4 hover:text-ink"
        >
          {userPaused ? "Reanudar animación" : "Pausar animación"}
        </button>
      )}
    </section>
  );
}
