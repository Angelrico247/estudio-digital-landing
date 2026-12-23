"use client";

import Image from "next/image";
import { gsap, useMotion } from "./motion";
import { piece } from "./media";

// Posición final de cada pieza, pegada a las orillas de la tarjeta.
const items = [
  { src: piece("Terra Inmobiliaria", "post-01"), place: "left-[-3%] top-[8%]", tilt: -12 },
  { src: piece("Dental Clinic", "post-01"), place: "left-[40%] top-[-14%]", tilt: 6 },
  { src: piece("Tertulia GDL", "post-01"), place: "right-[-2%] top-[5%]", tilt: 10 },
  { src: piece("VOLUME", "post-01"), place: "left-[-4%] bottom-[9%]", tilt: 8 },
  { src: piece("MovIng", "c01-1"), place: "left-[24%] bottom-[-16%]", tilt: -5 },
  { src: piece("Terra Inmobiliaria", "post-03"), place: "right-[26%] bottom-[-12%]", tilt: 4 },
  { src: piece("Tertulia GDL", "post-02"), place: "right-[-3%] bottom-[14%]", tilt: -9 },
];

const phrases = ["Una marca necesita forma.", "La forma necesita dirección.", "La dirección necesita acción."];

export default function NuevoShowcase() {
  const ref = useMotion<HTMLElement>((root) => {
    const card = root.querySelector<HTMLElement>("[data-card]")!;
    const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]", root);
    const lines = gsap.utils.toArray<HTMLElement>("[data-phrase]", root);
    gsap.set(lines, { opacity: 0, y: 24 });

    const timeline = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
    });

    // 1. Las piezas salen apiladas al centro y se abren hacia las orillas.
    timeline.from(
      pieces,
      {
        x: (_, el: HTMLElement) => card.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
        y: (_, el: HTMLElement) => card.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
        rotate: (i: number) => (i - 3) * 7,
        scale: 1.45,
        duration: 1.2,
      },
      0.15
    );

    // 2. Las frases se relevan en el hueco del centro.
    lines.forEach((line, i) => {
      const at = 1.1 + i * 0.75;
      timeline.to(line, { opacity: 1, y: 0, duration: 0.3 }, at);
      if (i < lines.length - 1) timeline.to(line, { opacity: 0, y: -24, duration: 0.3 }, at + 0.5);
    });

    // 3. La tarjeta se encoge para dar paso al mosaico.
    timeline.to(card, { scale: 0.38, y: () => window.innerHeight * 0.22, duration: 0.9 }, 3.4);
  });

  return (
    <section ref={ref} aria-label="Nuestra idea de marca" className="relative h-[360vh] bg-[#4c3aa8] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-5 motion-reduce:static sm:px-8">
        <div data-card className="relative h-[70vh] w-full max-w-[1200px] overflow-hidden rounded-xl bg-white text-ink">
          {items.map((item) => (
            <div
              key={item.src}
              data-piece
              aria-hidden
              className={`absolute w-[24%] overflow-hidden rounded-md shadow-xl sm:w-[14%] ${item.place}`}
              style={{ rotate: `${item.tilt}deg` }}
            >
              <Image src={item.src} alt="" width={460} height={575} sizes="(min-width: 640px) 200px, 30vw" className="aspect-[4/5] w-full object-cover" />
            </div>
          ))}
          {phrases.map((phrase, i) => (
            <p
              key={phrase}
              data-phrase
              className={`nv-title absolute inset-0 flex items-center justify-center px-[14%] text-center text-2xl sm:text-5xl ${
                i < phrases.length - 1 ? "opacity-0" : ""
              }`}
            >
              {phrase}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
