/**
 * Home page component that displays a grid of Pokémon cards
 * This is a Server Component that fetches the initial list of Pokémon
 */

import { Suspense } from 'react';
import { PokemonCard } from '@/components/PokemonCard';
import { PokemonSearch } from '@/components/PokemonSearch';
import { fetchPokemonList } from '@/lib/api';

/**
 * The main page component that renders the Pokémon Explorer interface
 * @returns {JSX.Element} The rendered home page with Pokémon grid and search
 */
export default async function Home() {
  // Fetch the initial 20 Pokémon from the PokeAPI for server-side rendering
  const initialData = await fetchPokemonList(20, 0);

  return (
    <main className="min-h-screen bg-white py-12 px-4 dark:bg-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header section */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            Pokémon Explorer
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-gray-500 dark:text-gray-300 sm:text-lg md:mt-5 md:max-w-3xl md:text-xl">
            Explore the wonderful world of Pokémon
          </p>
        </div>

        {/* Search Component */}
        <div className="mt-8">
          <PokemonSearch />
        </div>

        {/* Initial Pokémon Grid */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Featured Pokémon</h2>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="h-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
                    aria-hidden="true"
                  />
                ))}
              </div>
            }
          >
            <div
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              role="grid"
              aria-label="List of featured Pokémon"
            >
              {initialData.results.map((pokemon) => (
                <PokemonCard key={pokemon.name} pokemon={pokemon} />
              ))}
            </div>
          </Suspense>
        </div>
      </div>
    </main>
  );
}
