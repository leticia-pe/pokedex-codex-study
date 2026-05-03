export function formatPokemonName(name: string) {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatPokemonNumber(id: number) {
  return `#${String(id).padStart(4, "0")}`;
}

export function formatDecimeter(value: number) {
  return `${(value / 10).toLocaleString("pt-BR", {
    maximumFractionDigits: 1,
  })} m`;
}

export function formatHectogram(value: number) {
  return `${(value / 10).toLocaleString("pt-BR", {
    maximumFractionDigits: 1,
  })} kg`;
}
