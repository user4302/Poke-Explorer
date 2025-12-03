'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchPokemonList } from '@/lib/api';
import { PokemonCard } from './PokemonCard';
import { useEffect, useRef } from 'react';
import type { PokemonListResponse, PokemonListItem } from '@/types/pokemon';

const PAGE_SIZE = 20;

/**
 * Component that implements infinite scrolling for the Pokémon list
 * Automatically loads more Pokémon as the user scrolls down
 * 
 * @component
 * @example
 * <InfinitePokemonList />
 */
export function InfinitePokemonList() {
    // Create a ref to the loader element at the bottom of the list
    const loader = useRef<HTMLDivElement>(null);

    // Use React Query's useInfiniteQuery for paginated data
    const {
        data,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        status,
    } = useInfiniteQuery<PokemonListResponse>({
        // Unique key for the query cache
        queryKey: ['pokemon', 'infinite'],

        // Fetch function that gets the next page of Pokémon
        queryFn: async (context) => {
            const pageParam = context.pageParam as number | undefined;
            return await fetchPokemonList(PAGE_SIZE, (pageParam || 0) * PAGE_SIZE);
        },

        // Initial page parameter
        initialPageParam: 0,

        // Calculate the next page parameter
        getNextPageParam: (lastPage: PokemonListResponse, allPages: PokemonListResponse[]) => {
            // If we've fetched less than the page size, we've reached the end
            if (lastPage.results.length < PAGE_SIZE) return undefined;
            return allPages.length;
        },
    });

    // Set up intersection observer for infinite scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                // If the loader is in view and there are more pages to load, fetch the next page
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 0.1 } // Trigger when 10% of the loader is visible
        );

        // Start observing the loader element
        if (loader.current) {
            observer.observe(loader.current);
        }

        // Clean up the observer when the component unmounts
        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    // Show loading skeleton while initial data is being fetched
    if (status === 'pending' || !data) {
        return (
            <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                aria-busy="true"
            >
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="h-64 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
                        aria-hidden="true"
                    />
                ))}
            </div>
        );
    }

    // Show error message if the query fails
    if (status === 'error') {
        return (
            <div
                className="text-center text-red-500"
                role="alert"
                aria-live="assertive"
            >
                Error loading Pokémon. Please try again.
            </div>
        );
    }

    // Flatten the pages array to get all Pokémon in a single array
    const allPokemon = data.pages.flatMap(page => page.results);

    return (
        <div className="space-y-8">
            {/* Grid of Pokémon cards */}
            <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                role="grid"
                aria-label="List of Pokémon"
            >
                {allPokemon.map((pokemon) => (
                    <PokemonCard key={pokemon.name} pokemon={pokemon} />
                ))}
            </div>

            {/* Loading indicator at the bottom */}
            <div
                ref={loader}
                className="h-20 flex items-center justify-center"
                aria-live="polite"
            >
                {isFetchingNextPage ? (
                    // Loading spinner
                    <div
                        className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"
                        aria-label="Loading more Pokémon..."
                    />
                ) : hasNextPage ? (
                    // Fallback button in case Intersection Observer isn't supported
                    <button
                        onClick={() => fetchNextPage()}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        aria-label="Load more Pokémon"
                    >
                        Load More
                    </button>
                ) : (
                    // Message when all Pokémon have been loaded
                    <p className="text-gray-500 dark:text-gray-400">
                        No more Pokémon to load
                    </p>
                )}
            </div>
        </div>
    );
}
