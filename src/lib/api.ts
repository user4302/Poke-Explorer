import { PokemonListResponse, PokemonDetails } from '@/types/pokemon';

export async function fetchPokemonList(limit = 20, offset = 0): Promise<PokemonListResponse> {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    if (!res.ok) {
        throw new Error('Failed to fetch Pokémon list');
    }
    return res.json();
}

export async function fetchPokemonDetails(name: string): Promise<PokemonDetails> {
    try {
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
