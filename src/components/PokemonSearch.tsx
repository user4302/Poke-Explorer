'use client';

import { useState } from 'react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useQuery } from '@tanstack/react-query';
import { fetchPokemonList } from '@/lib/api';
import { PokemonCard } from './PokemonCard';
import type { PokemonListResponse } from '@/types/pokemon';

/**
 * Search component that allows users to search and filter Pokémon by name.
 * 
 * This component provides a search input that filters Pokémon in real-time as the user types.
 * It uses debouncing to prevent excessive API calls and shows search results below the input.
 * 
 * @component
 * @example
 * <PokemonSearch />
 */
export function PokemonSearch() {
    // State to store the current search term
    const [searchTerm, setSearchTerm] = useState('');

    // Debounce the search term to prevent excessive re-renders and API calls
    const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);

    // Fetch and filter Pokémon based on the search term
    const { data, isLoading, isError } = useQuery<PokemonListResponse>({
        // Unique key for the query cache, includes the debounced search term
        queryKey: ['pokemon', 'search', debouncedSearchTerm],

        // Fetch all Pokémon for client-side filtering
        queryFn: () => fetchPokemonList(1000, 0),

        // Always enable the query
        enabled: true,

        // Filter the results based on the search term
        select: (data) => ({
            ...data,
            results: data.results.filter(pokemon =>
                pokemon.name.includes(debouncedSearchTerm.toLowerCase())
            ),
        }),
    });

    return (
        <div
            className="w-full max-w-2xl mx-auto mb-8"
            role="search"
            aria-label="Pokémon search"
        >
            {/* Search input with clear button */}
            <div className="relative">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Pokémon..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    aria-label="Search Pokémon"
                    aria-controls="search-results"
                />
                {/* Clear search button */}
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                        aria-label="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>

            {/* Loading state */}
            {isLoading && searchTerm && (
                <div
                    className="mt-4 text-center text-gray-500 dark:text-gray-400"
                    role="status"
                    aria-live="polite"
                >
                    Searching...
                </div>
            )}

            {/* Error state */}
            {isError && (
                <div
                    className="mt-4 text-center text-red-500"
                    role="alert"
                    aria-live="assertive"
                >
                    Error loading Pokémon. Please try again.
                </div>
            )}

            {/* No results state */}
            {!isLoading && !isError && searchTerm && data?.results.length === 0 && (
                <div
                    className="mt-4 text-center text-gray-500 dark:text-gray-400"
                    role="status"
                    aria-live="polite"
                >
                    No Pokémon found matching "{searchTerm}"
                </div>
            )}

            {/* Search results */}
            {searchTerm && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Search Results</h2>
                    <div
                        id="search-results"
                        className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                        role="region"
                        aria-live="polite"
                        aria-atomic="false"
                        aria-relevant="additions removals"
                    >
                        {data?.results.map((pokemon) => (
                            <PokemonCard
                                key={pokemon.name}
                                pokemon={pokemon}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
