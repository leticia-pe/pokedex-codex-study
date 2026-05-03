import Image from "next/image";
import type { PokemonCard } from "@/lib/pokeapi";
import { formatDecimeter, formatHectogram, formatPokemonName, formatPokemonNumber } from "@/lib/format";
import styles from "./PokemonCardItem.module.scss";

type PokemonCardItemProps = {
  pokemon: PokemonCard;
};

export function PokemonCardItem({ pokemon }: PokemonCardItemProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={pokemon.image}
          alt={formatPokemonName(pokemon.name)}
          width={180}
          height={180}
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
          priority={pokemon.id <= 8}
        />
      </div>

      <div className={styles.content}>
        <span className={styles.number}>{formatPokemonNumber(pokemon.id)}</span>
        <h2>{formatPokemonName(pokemon.name)}</h2>

        <ul className={styles.types} aria-label={`Tipos de ${formatPokemonName(pokemon.name)}`}>
          {pokemon.types.map((type) => (
            <li key={type}>{formatPokemonName(type)}</li>
          ))}
        </ul>

        <dl className={styles.details}>
          <div>
            <dt>Altura</dt>
            <dd>{formatDecimeter(pokemon.height)}</dd>
          </div>
          <div>
            <dt>Peso</dt>
            <dd>{formatHectogram(pokemon.weight)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
