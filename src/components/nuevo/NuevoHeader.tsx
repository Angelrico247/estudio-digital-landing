"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useDialogFocus } from "../useDialogFocus";
import { useScheduleCall } from "../ScheduleCallContext";
import { site } from "@/data/site";

const links = [
  { label: "Trabajo", href: "#trabajo" },
  { label: "Servicios", href: "#servicios" },
  { label: "Método", href: "#metodo" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

// Tres líneas que se convierten en una X.
function MenuIcon({ open }: { open: boolean }) {
  const line = "absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 motion-reduce:transition-none";
  return (
    <span aria-hidden className="relative block h-3 w-5">
      <span className={`${line} ${open ? "top-[5px] rotate-45 delay-200" : "top-0"}`} />
      <span className={`${line} top-[5px] ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span className={`${line} ${open ? "top-[5px] -rotate-45 delay-200" : "top-[10px]"}`} />
    </span>
  );
}

export default function NuevoHeader() {
  // Al bajar, la barra se compacta: solo los aros, "Contacto" y la hamburguesa.
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { open: openScheduleCall } = useScheduleCall();
  useDialogFocus(open, menuRef);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Ya compactada, cada bloque lleva su píldora oscura para leerse sobre secciones claras y oscuras. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white">
        <div className="flex h-20 items-center justify-between px-3 sm:px-6">
          <a
            href="#inicio"
            aria-label={site.name}
            className={`pointer-events-auto flex h-11 items-center gap-2 rounded-full px-3 transition-colors duration-300 ${
              compact ? "bg-dark/85 backdrop-blur-md" : ""
            }`}
          >
            <Image src="/twid-circles.webp" alt="" width={929} height={587} priority sizes="58px" className="h-8 w-auto" />
            <Image
              src="/twid-wordmark.webp"
              alt=""
              width={135}
              height={45}
              unoptimized
              className={`h-[18px] w-auto ${compact ? "hidden" : ""}`}
            />
          </a>

          <nav
            aria-label="Principal"
            inert={compact}
            className={`absolute left-1/2 hidden -translate-x-1/2 gap-9 text-sm transition-opacity duration-300 lg:flex ${
              compact ? "opacity-0" : "pointer-events-auto opacity-100"
            }`}
          >
            {links.slice(0, 4).map((link) => (
              <a key={link.href} href={link.href} className="hover:underline hover:underline-offset-8">
                {link.label}
              </a>
            ))}
          </nav>

          <div
            className={`pointer-events-auto flex h-11 items-center gap-4 rounded-full pl-4 pr-1.5 text-sm transition-colors duration-300 ${
              compact ? "bg-dark/85 backdrop-blur-md" : ""
            }`}
          >
            <a href="#contacto" className="flex items-center gap-2.5">
              <span aria-hidden className="h-2 w-2 rounded-full bg-primary-light" />
              Contacto
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-label="Abrir menú"
              className={`h-9 w-9 items-center justify-center rounded-full ${compact ? "flex" : "flex lg:hidden"}`}
            >
              <MenuIcon open={false} />
            </button>
          </div>
        </div>
      </header>

      {/* Siempre montado para que también se anime al cerrar; se abre en círculo desde la hamburguesa.
          La visibilidad solo se anima al cerrar: al abrir debe verse de inmediato para recibir el foco. */}
      <div
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        tabIndex={-1}
        inert={!open}
        className={`fixed inset-0 z-[55] flex flex-col justify-between gap-6 overflow-y-auto bg-[#07071a] px-5 pb-10 pt-24 text-white outline-none duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none sm:px-8 ${
          open
            ? "visible transition-[clip-path] [clip-path:circle(150%_at_calc(100%_-_36px)_40px)] sm:[clip-path:circle(150%_at_calc(100%_-_48px)_40px)]"
            : "invisible transition-[clip-path,visibility] [clip-path:circle(0%_at_calc(100%_-_36px)_40px)] sm:[clip-path:circle(0%_at_calc(100%_-_48px)_40px)]"
        }`}
      >
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={() => setOpen(false)}
          className="absolute right-[18px] top-[22px] flex h-9 w-9 items-center justify-center rounded-full sm:right-[30px]"
        >
          <MenuIcon open={open} />
        </button>
        <nav aria-label="Menú">
          <ul>
            {links.map((link, i) => (
              <li key={link.href} className="overflow-hidden border-b border-white/15">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${250 + i * 70}ms` : "0ms" }}
                  className={`nv-title block py-4 text-4xl transition-[translate,opacity,color] duration-500 ease-out hover:text-primary-light motion-reduce:transition-none sm:text-6xl ${
                    open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            openScheduleCall();
          }}
          style={{ transitionDelay: open ? `${250 + links.length * 70}ms` : "0ms" }}
          className={`nv-link w-fit shrink-0 transition-[translate,opacity] duration-500 motion-reduce:transition-none ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span>Agenda una llamada</span>
          <span aria-hidden>→</span>
        </button>
      </div>
    </>
  );
}
