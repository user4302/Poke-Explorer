/**
 * Client component for displaying a Pokémon card in a grid
 * 
 * @component
 * @example
 * <PokemonCard pokemon={{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }} />
 */
'use client';

import Image from 'next/image';
import Link from 'next/link';

/**
 * Props for the PokemonCard component
 * @property {Object} pokemon - The Pokémon data to display
 * @property {string} pokemon.name - The name of the Pokémon
 * @property {string} pokemon.url - The URL to fetch the Pokémon's details
 */
interface PokemonCardProps {
    pokemon: {
        name: string;
        url: string;
    };
}

/**
 * A clickable card component that displays a Pokémon's image, name, and ID
 * @param {PokemonCardProps} props - The component props
 * @returns {JSX.Element} A styled card component for a Pokémon
 */
export function PokemonCard({ pokemon }: PokemonCardProps) {
    // Extract the Pokémon ID from the URL
    const pokemonId = pokemon.url.split('/').filter(Boolean).pop();

    // Construct the URL for the Pokémon's official artwork
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

    return (
        <Link
            href={`/pokemon/${pokemon.name}`}
            // Styling classes for the card with hover effects and dark mode support
            className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
            aria-label={`View details for ${pokemon.name}`}
        >
            <div className="flex flex-col items-center">
                {/* Pokémon image container */}
                <div className="relative h-32 w-32">
                    <Image
                        src={imageUrl}
                        alt={pokemon.name}
                        width={128}
                        height={128}
                        className="object-contain"
                        unoptimized // Using unoptimized because we're loading from an external URL
                        priority={false}
                    />
                </div>
                {/* Pokémon name */}
                <h2 className="mt-2 text-xl font-semibold capitalize">
                    {pokemon.name}
                </h2>
                {/* Pokémon ID with leading zeros */}
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    #{pokemonId?.toString().padStart(3, '0')}
                </p>
            </div>
        </Link>
    );
}
