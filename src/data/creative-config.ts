import { site } from "./site";

/**
 * Configuración de contacto y enlaces de TWID Creative (/creative).
 * Todo lo que cambia con frecuencia vive aquí; los componentes no hardcodean URLs.
 */
export const creativeConfig = {
  email: site.email,
  location: site.location,

  /** Portada de TWID, que junta Creative y Development. */
  developmentUrl: "/",

  privacyUrl: "/aviso-de-privacidad",
  termsUrl: "/terminos",
  accessibilityUrl: "/accesibilidad",
};

export const creativeNav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Paquetes", href: "#paquetes" },
  { label: "Contacto", href: "#contacto" },
];
