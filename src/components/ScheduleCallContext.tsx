"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

// `loading` le da su propio límite de espera: sin él, mientras se descarga el modal se muestra el
// loading.tsx de la ruta en lugar de toda la página y se pierde la posición del scroll.
const ScheduleCallModal = dynamic(() => import("./ScheduleCallModal"), { loading: () => null });

type ScheduleCallContextValue = {
  open: () => void;
};

const ScheduleCallContext = createContext<ScheduleCallContextValue | null>(null);

export function ScheduleCallProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ScheduleCallContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      {isOpen && <ScheduleCallModal isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </ScheduleCallContext.Provider>
  );
}

export function useScheduleCall() {
  const ctx = useContext(ScheduleCallContext);
  if (!ctx) throw new Error("useScheduleCall debe usarse dentro de ScheduleCallProvider");
  return ctx;
}
