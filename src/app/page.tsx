/**
 * Home page component that displays a grid of Pokémon cards with infinite scrolling.
 * This is a Server Component that provides the initial layout and search functionality.
 * 
 * The page features:
 * - A search component for filtering Pokémon by name
 * - Infinite scrolling to load more Pokémon as the user scrolls down
 * - Loading states and error boundaries
 * - Server-side rendering for better initial load performance
 */

import { Suspense } from 'react';
import { PokemonSearch } from '@/components/PokemonSearch';
import { InfinitePokemonList } from '@/components/InfinitePokemonList';

/**
 * The main page component that renders the Pokémon Explorer interface.
 * 
 * @returns {JSX.Element} The rendered home page with infinite scrolling Pokémon grid and search
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-white py-12 px-4 dark:bg-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page header section */}
        <div className="text-center" role="banner">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
            Pokémon Explorer
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-gray-500 dark:text-gray-300 sm:text-lg md:mt-5 md:max-w-3xl md:text-xl">
            Explore the wonderful world of Pokémon
          </p>
        </div>

        {/* Search Component */}
        <div className="mt-8" role="search">
          <PokemonSearch />
        </div>

        {/* Infinite Scroll Pokémon List */}
        <div className="mt-12" role="region" aria-label="Pokémon List">
          <h2 className="text-2xl font-bold mb-6">Pokémon</h2>
          <Suspense
            fallback={
              // Loading skeleton while data is being fetched
              <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                aria-busy="true"
                aria-live="polite"
              >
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
            <InfinitePokemonList />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
