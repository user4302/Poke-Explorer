'use client';

import { useState } from 'react';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useQuery } from '@tanstack/react-query';
import { fetchPokemonList } from '@/lib/api';
import { PokemonCard } from './PokemonCard';
import { PokemonListResponse } from '@/types/pokemon';

/**
 * Search component for filtering Pokémon by name
 */
export function PokemonSearch() {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);

    const { data, isLoading, isError } = useQuery<PokemonListResponse>({
        queryKey: ['pokemon', 'search', debouncedSearchTerm],
        queryFn: () => fetchPokemonList(1000, 0), // Fetch all Pokémon for client-side filtering
        enabled: true,
        select: (data) => ({
            ...data,
            results: data.results.filter(pokemon =>
                pokemon.name.includes(debouncedSearchTerm.toLowerCase())
            ),
        }),
    });

    return (
        <div className="w-full max-w-2xl mx-auto mb-8">
            <div className="relative">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Pokémon..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    aria-label="Search Pokémon"
                />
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

            {isLoading && searchTerm && (
                <div className="mt-4 text-center text-gray-500 dark:text-gray-400">
                    Searching...
                </div>
            )}

            {isError && (
                <div className="mt-4 text-center text-red-500">
                    Error loading Pokémon. Please try again.
                </div>
            )}

            {!isLoading && !isError && searchTerm && data?.results.length === 0 && (
                <div className="mt-4 text-center text-gray-500 dark:text-gray-400">
                    No Pokémon found matching "{searchTerm}"
                </div>
            )}

            {searchTerm && (
                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Search Results</h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {data?.results.map((pokemon) => (
                            <PokemonCard key={pokemon.name} pokemon={pokemon} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
