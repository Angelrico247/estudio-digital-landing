"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "./motion";

/** Scroll con inercia, sincronizado con ScrollTrigger. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      anchors: true,
      // Dentro de un diálogo la rueda la maneja el navegador, para que su contenido se pueda recorrer.
      prevent: (node) => node.getAttribute("role") === "dialog",
    });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (seconds: number) => lenis.raf(seconds * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Los modales bloquean la página fijando el body; mientras tanto Lenis se detiene y,
    // al cerrarse, retoma desde la posición que el modal restauró.
    const observer = new MutationObserver(() => {
      if (document.body.style.position === "fixed") {
        lenis.stop();
      } else if (lenis.isStopped) {
        lenis.start();
        lenis.resize();
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
      }
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
