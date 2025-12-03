/**
 * Home page component that displays a grid of Pokémon cards
 * This is a Server Component that fetches the initial list of Pokémon
 */

import { Suspense } from 'react';
import { PokemonCard } from '@/components/PokemonCard';
import { fetchPokemonList } from '@/lib/api';

/**
 * The main page component that renders the Pokémon Explorer interface
 * @returns {JSX.Element} The rendered home page with Pokémon grid
 */
export default async function Home() {
  // Fetch the first 20 Pokémon from the PokeAPI
  const pokemonList = await fetchPokemonList(20, 0);

  return (
    // Main container with responsive padding and dark mode support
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

        {/* Pokémon grid with Suspense for loading states */}
        <Suspense
          fallback={
            // Loading skeleton while data is being fetched
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {/* Create 20 placeholder cards */}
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
          {/* Actual Pokémon grid */}
          <div
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            role="grid"
            aria-label="List of Pokémon"
          >
            {pokemonList.results.map((pokemon) => (
              <PokemonCard
                key={pokemon.name}
                pokemon={pokemon}
              />
            ))}
          </div>
        </Suspense>
      </div>
    </main>
  );
}
