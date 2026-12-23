"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const NO_REDUCE = "(prefers-reduced-motion: no-preference)";
export const WIDE = `(min-width: 768px) and ${NO_REDUCE}`;

/**
 * Animaciones de GSAP atadas a un elemento. Solo corren si se cumple `query`, así que quien pide
 * menos movimiento ve la página quieta, en su estado final.
 */
export function useMotion<T extends HTMLElement = HTMLElement>(setup: (root: T) => void, query = NO_REDUCE) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add(query, () => setup(root), root);
    return () => media.revert();
    // Las animaciones se arman una sola vez al montar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
