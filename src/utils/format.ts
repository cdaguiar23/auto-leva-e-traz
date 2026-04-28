export function formatBRL(value: number): string {
  const fixed = value.toFixed(2).replace(".", ",");
  return `R$ ${fixed}`;
}

export function formatKm(value: number): string {
  return `${value.toFixed(1)} km`;
}

