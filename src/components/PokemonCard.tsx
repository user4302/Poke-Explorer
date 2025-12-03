'use client';

import Image from 'next/image';
import Link from 'next/link';

export function PokemonCard({ pokemon }: { pokemon: { name: string; url: string } }) {
    const pokemonId = pokemon.url.split('/').filter(Boolean).pop();
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

    return (
        <Link
            href={`/pokemon/${pokemon.name}`}
            className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
        >
            <div className="flex flex-col items-center">
                <div className="relative h-32 w-32">
                    <Image
                        src={imageUrl}
                        alt={pokemon.name}
                        width={128}
                        height={128}
                        className="object-contain"
                        unoptimized
                    />
                </div>
                <h2 className="mt-2 text-xl font-semibold capitalize">
                    {pokemon.name}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    #{pokemonId?.toString().padStart(3, '0')}
                </p>
            </div>
        </Link>
    );
}
