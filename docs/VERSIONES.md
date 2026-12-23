# Versiones de la portada

## Actual (desde el 23 de diciembre de 2026)

Rediseño que junta Creative y Development en una sola portada.

- Ruta: `src/app/page.tsx` y `src/app/home.css`
- Componentes: `src/components/nuevo/`
- Animaciones: GSAP (ScrollTrigger) y Lenis

## Anterior: landing de TWID Development

Ya no se muestra en el sitio, pero se conserva completa.

- Composición: `src/components/anterior/HomeDevelopment.tsx`
- Componentes: `Header`, `Hero`, `Projects`, `About`, `CTASection`, `Contact`, `ClosingBanner`, `Footer` en `src/components/`
- Textos y proyectos: `src/data/development.ts`
- Copia exacta del sitio antes del cambio: rama `backup/home-development` (commit `f8c182b`)

### Cómo volver a mostrarla

En otra ruta, por ejemplo `/development`, crear `src/app/development/page.tsx` con:

```tsx
export { default } from "@/components/anterior/HomeDevelopment";
```

Para regresar todo el sitio a como estaba, desplegar desde la rama `backup/home-development`, o usar
"Instant Rollback" en Vercel sobre el despliegue anterior.

## Respaldos más antiguos

- Rama `backup/development-tech`
- Rama `redesign-seppo`
