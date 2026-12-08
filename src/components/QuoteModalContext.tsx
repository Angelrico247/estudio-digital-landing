"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

// El cotizador solo se necesita al abrirlo: su código se descarga en el primer clic, no con la página.
// `loading` le da su propio límite de espera: sin él, mientras se descarga el modal se muestra el
// loading.tsx de la ruta en lugar de toda la página y se pierde la posición del scroll.
const QuoteModal = dynamic(() => import("./QuoteModal"), { loading: () => null });

export type QuotePreset = {
  /** Qué marca abre el cotizador: define las opciones y los colores. Por defecto, Development. */
  brand?: "development" | "creative";
  type?: "paquete" | "servicio";
  /** Si viene, el cotizador salta directo al paso del giro. */
  selection?: string;
};

type QuoteModalContextValue = {
  open: (preset?: QuotePreset) => void;
};

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<QuotePreset | null>(null);

  return (
    <QuoteModalContext.Provider
      value={{
        open: (p) => {
          setPreset(p ?? null);
          setIsOpen(true);
        },
      }}
    >
      {children}
      {isOpen && <QuoteModal isOpen={isOpen} preset={preset} onClose={() => setIsOpen(false)} />}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error("useQuoteModal debe usarse dentro de QuoteModalProvider");
  return ctx;
}
