"use client";

import { Fragment } from "react";
import { gsap, useMotion } from "./motion";

/** Las palabras se van encendiendo conforme se hace scroll. */
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useMotion<HTMLSpanElement>((root) => {
    gsap.fromTo(
      root.querySelectorAll("[data-word]"),
      { opacity: 0.14 },
      { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 88%", end: "top 40%", scrub: true } }
    );
  });

  return (
    <span ref={ref} className={`block ${className}`}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span data-word className="inline-block">
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
