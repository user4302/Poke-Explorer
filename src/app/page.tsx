import { Suspense } from 'react';
import { PokemonCard } from '@/components/PokemonCard';
import { fetchPokemonList } from '@/lib/api';

export default async function Home() {
  const pokemonList = await fetchPokemonList(20, 0);

  return (
    <main className="min-h-screen bg-white py-12 px-4 dark:bg-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            Pokémon Explorer
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-gray-500 dark:text-gray-300 sm:text-lg md:mt-5 md:max-w-3xl md:text-xl">
            Explore the wonderful world of Pokémon
          </p>
        </div>

        <Suspense fallback={
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
            ))}
          </div>
        }>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {pokemonList.results.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </div>
        </Suspense>
      </div>
    </main>
  );
}
