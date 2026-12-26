/** Une inicio y fin, sin repetir el año cuando son iguales. */
export function formatPeriod(start: string, end: string) {
  return start === end ? start : `${start} – ${end}`;
}
