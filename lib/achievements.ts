import type { Achievement } from "@/types/Achievement";

/** Primer año del texto: sirve para "2025" y "2022 - Actualidad". */
const firstYear = (year: string) => Number(year.match(/\d{4}/)?.[0] ?? 0);

export function sortByNewest(achievements: Achievement[]) {
  return [...achievements].sort((a, b) => firstYear(b.year) - firstYear(a.year));
}

/** Parte de la foto que se conserva al recortarla. */
export const focusClass: Record<Achievement["focus"], string> = {
  izquierda: "object-left",
  centro: "object-center",
  derecha: "object-[75%_50%]",
};
