const API_BASE_URL = "https://pokeapi.co/api/v2";

export const POKEMON_PAGE_SIZE = 24;

type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

type PokemonDetailResponse = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
};

export type PokemonCard = {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
};

export type PokemonPage = {
  total: number;
  totalPages: number;
  pokemons: PokemonCard[];
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    next: {
      revalidate: 60 * 60 * 24,
    },
  });

  if (!response.ok) {
    throw new Error(`PokeAPI request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function getFallbackArtwork(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function normalizePokemon(pokemon: PokemonDetailResponse): PokemonCard {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.sprites.other?.["official-artwork"]?.front_default ?? getFallbackArtwork(pokemon.id),
    types: pokemon.types.sort((a, b) => a.slot - b.slot).map(({ type }) => type.name),
    height: pokemon.height,
    weight: pokemon.weight,
  };
}

export async function getPokemonPage(page: number): Promise<PokemonPage> {
  const offset = (page - 1) * POKEMON_PAGE_SIZE;
  const list = await fetchJson<PokemonListResponse>(
    `${API_BASE_URL}/pokemon?limit=${POKEMON_PAGE_SIZE}&offset=${offset}`,
  );

  const pokemons = await Promise.all(
    list.results.map((pokemon) => fetchJson<PokemonDetailResponse>(pokemon.url).then(normalizePokemon)),
  );

  return {
    total: list.count,
    totalPages: Math.ceil(list.count / POKEMON_PAGE_SIZE),
    pokemons,
  };
}
