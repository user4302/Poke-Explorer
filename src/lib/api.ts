/**
 * API utility functions for interacting with the PokeAPI
 */
import type { PokemonDetails } from '@/types/pokemon';

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Array<{
        name: string;
        url: string;
    }>;
}

/**
 * Fetches a paginated list of Pokémon from the PokeAPI
 * @param limit - Number of Pokémon to fetch per page (default: 20)
 * @param offset - Number of Pokémon to skip (for pagination, default: 0)
 * @returns Promise resolving to the list of Pokémon
 * @throws Error if the API request fails
 */
export async function fetchPokemonList(limit = 20, offset = 0): Promise<PokemonListResponse> {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
        );

        if (!response.ok) {
            throw new Error(`Failed to fetch Pokémon list: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching Pokémon list:', error);
        throw error;
    }
}

/**
 * Fetches detailed information about a specific Pokémon
 * @param name - Name or ID of the Pokémon to fetch
 * @returns Promise resolving to the Pokémon's detailed information
 * @throws Error if the Pokémon is not found or if the request fails
 */
export async function fetchPokemonDetails(name: string): Promise<PokemonDetails> {
    try {
        // Normalize the Pokémon name to handle case sensitivity and whitespace
        const formattedName = name.toLowerCase().trim();
        console.log(`Fetching details for Pokémon: ${formattedName}`);

        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${formattedName}`);

        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`Pokémon "${name}" not found`);
            }
            throw new Error(`Failed to fetch details: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        console.log(`Successfully fetched data for: ${data.name}`);

        return data;
    } catch (error) {
        console.error('Error in fetchPokemonDetails:', error);
        throw error;
    }
}
