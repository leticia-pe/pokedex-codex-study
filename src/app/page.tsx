import { notFound } from "next/navigation";
import { PokedexHeader } from "@/components/PokedexHeader/PokedexHeader";
import { PokemonGrid } from "@/components/PokemonGrid/PokemonGrid";
import { Pagination } from "@/components/Pagination/Pagination";
import { getPokemonPage, POKEMON_PAGE_SIZE } from "@/lib/pokeapi";
import styles from "./page.module.scss";

type SearchParams = {
  page?: string;
};

type HomeProps = {
  searchParams?: Promise<SearchParams>;
};

function parsePage(value: string | undefined) {
  const page = Number(value ?? "1");
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const currentPage = parsePage(params?.page);
  const pokedex = await getPokemonPage(currentPage);

  if (currentPage > pokedex.totalPages) {
    notFound();
  }

  return (
    <main className={styles.shell}>
      <PokedexHeader total={pokedex.total} pageSize={POKEMON_PAGE_SIZE} />
      <PokemonGrid pokemons={pokedex.pokemons} />
      <Pagination currentPage={currentPage} totalPages={pokedex.totalPages} />
    </main>
  );
}
