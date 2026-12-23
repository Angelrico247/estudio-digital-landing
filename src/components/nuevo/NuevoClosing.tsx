"use client";

import Image from "next/image";
import { useScheduleCall } from "../ScheduleCallContext";
import { gsap, useMotion } from "./motion";
import { piece } from "./media";

export default function NuevoClosing() {
  const { open } = useScheduleCall();
  const ref = useMotion<HTMLElement>((root) => {
    const scrollTrigger = { trigger: root.querySelector("h2"), start: "top 85%", end: "top 35%", scrub: true };
    gsap.fromTo(
      root.querySelectorAll("[data-word]"),
      { opacity: 0.14 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger }
    );
    // La miniatura dentro del titular se abre conforme avanza el scroll.
    gsap.from(root.querySelector("[data-inline]"), { width: 0, marginInline: 0, ease: "none", scrollTrigger: { ...scrollTrigger } });
  });

  const words = (text: string) =>
    text.split(" ").map((word, i) => (
      <span key={i}>
        <span data-word className="inline-block">
          {word}
        </span>{" "}
      </span>
    ));

  return (
    <section ref={ref} className="px-5 py-24 sm:px-8 lg:py-36">
      <h2 className="nv-title text-[clamp(2.25rem,6.5vw,5.5rem)] uppercase">
        {words("Convierte la percepción")}
        <span data-inline aria-hidden className="relative mx-2 inline-block h-[0.72em] w-[1.5em] overflow-hidden rounded-md align-baseline">
          <Image src={piece("MovIng", "mockup-perfil")} alt="" fill sizes="200px" className="object-cover" />
        </span>
        {words("de tu marca en clientes")}
      </h2>
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <p className="text-xs uppercase tracking-[0.18em]">Siguiente paso</p>
        <div>
          <p className="max-w-lg text-xl leading-relaxed sm:text-2xl">
            Una buena marca hace más que verse bien: genera confianza, respalda tu precio y sigue trabajando con el
            tiempo.
          </p>
          <button type="button" onClick={open} className="nv-link mt-10">
            <span>Agenda una llamada</span>
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
