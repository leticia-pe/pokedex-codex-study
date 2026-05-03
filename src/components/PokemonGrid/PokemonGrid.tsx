import type { PokemonCard } from "@/lib/pokeapi";
import { PokemonCardItem } from "../PokemonCardItem/PokemonCardItem";
import styles from "./PokemonGrid.module.scss";

type PokemonGridProps = {
  pokemons: PokemonCard[];
};

export function PokemonGrid({ pokemons }: PokemonGridProps) {
  return (
    <section className={styles.grid} aria-label="Lista de Pokemon">
      {pokemons.map((pokemon) => (
        <PokemonCardItem key={pokemon.id} pokemon={pokemon} />
      ))}
    </section>
  );
}
