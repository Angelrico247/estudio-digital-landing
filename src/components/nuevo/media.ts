/**
 * Imágenes del rediseño, tomadas del material que ya existe en project-showcases. Así no hay
 * rutas con hash copiadas a mano.
 */
import { projectShowcases, type ShowcaseImage } from "@/data/project-showcases";

// Las piezas con testimonios, reseñas o cifras de los conceptos son ficticias: no se usan de vitrina.
const fictitious = /testimonio|resenas|cifras/i;

/** Todas las piezas de un proyecto, en el orden en que aparecen en su ficha. */
function pieces(name: string): ShowcaseImage[] {
  return (projectShowcases[name]?.sections ?? []).flatMap((section) =>
    section.kind === "grid" ? section.images : section.carousels.flatMap((carousel) => carousel.slides)
  );
}

export function pieceCount(name: string) {
  return pieces(name).length;
}

/** La primera pieza cuya ruta contiene `match`. */
export function piece(name: string, match: string): string {
  const all = pieces(name);
  return (all.find((image) => image.src.includes(match)) ?? all[0]).src;
}

/** Muestra variada de piezas, alternando proyectos, para el muro de miniaturas. */
export function wall(total: number): string[] {
  const lists = Object.keys(projectShowcases).map((name) =>
    pieces(name)
      .filter((image) => !fictitious.test(image.src) && !image.src.includes("mockup"))
      .map((image) => image.src)
  );
  const mixed: string[] = [];
  for (let i = 0; mixed.length < total && lists.some((list) => i < list.length); i++) {
    for (const list of lists) if (list[i] && mixed.length < total) mixed.push(list[i]);
  }
  return mixed;
}
