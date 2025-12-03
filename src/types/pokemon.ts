/**
 * Type definitions for the PokeAPI responses
 */

/**
 * Response type for the Pokémon list endpoint
 * @property {number} count - Total number of Pokémon available
 * @property {string | null} next - URL for the next page of results, or null if this is the last page
 * @property {string | null} previous - URL for the previous page of results, or null if this is the first page
 * @property {Array<PokemonListItem>} results - Array of Pokémon with their names and detail URLs
 */
export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonListItem[];
}

/**
 * Type for a single Pokémon in the list
 */
export interface PokemonListItem {
    name: string;
    url: string;
}

/**
 * Detailed information about a specific Pokémon
 * @property {number} id - The Pokémon's unique ID
 * @property {string} name - The Pokémon's name
 * @property {number} height - The Pokémon's height in decimeters
 * @property {number} weight - The Pokémon's weight in hectograms
 * @property {Object} sprites - Contains URLs for the Pokémon's sprites
 * @property {string} sprites.front_default - Default front-facing sprite URL
 * @property {Object} sprites.other - Additional sprite variants
 * @property {Object} sprites.other['official-artwork'] - Official artwork sprites
 * @property {string} sprites.other['official-artwork'].front_default - Default official artwork URL
 * @property {Array<{slot: number, type: {name: string, url: string}}>} types - The Pokémon's types
 * @property {Array<{base_stat: number, effort: number, stat: {name: string, url: string}}>} stats - The Pokémon's base stats
 */
export interface PokemonDetails {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
        other: {
            'official-artwork': {
                front_default: string;
            };
        };
    };
    types: {
        slot: number;
        type: {
            name: string;
            url: string;
        };
    }[];
    stats: {
        base_stat: number;
        effort: number;
        stat: {
            name: string;
            url: string;
        };
    }[];
}
