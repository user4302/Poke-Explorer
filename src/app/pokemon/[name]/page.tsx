'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { fetchPokemonDetails } from '@/lib/api';
import { PokemonDetails } from '@/types/pokemon';

export default function PokemonPage() {
    const params = useParams<{ name: string }>();
    const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadPokemon = async () => {
            try {
                if (!params.name) {
                    throw new Error('No Pokémon name provided');
                }

                const name = Array.isArray(params.name) ? params.name[0] : params.name;
                console.log('Loading Pokémon:', name);
                const data = await fetchPokemonDetails(name);
                setPokemon(data);
                setError(null);
            } catch (err) {
                console.error('Failed to load Pokémon:', err);
                setError(err instanceof Error ? err.message : 'Failed to load Pokémon');
            } finally {
                setIsLoading(false);
            }
        };

        loadPokemon();
    }, [params.name]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error || !pokemon) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center p-6 max-w-md mx-auto">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">
                        {error || 'Pokémon not found'}
                    </h2>
                    <Link
                        href="/"
                        className="inline-flex items-center text-blue-600 hover:underline"
                    >
                        ← Back to Pokédex
                    </Link>
                </div>
            </div>
        );
    }

    const imageUrl = pokemon.sprites.other?.['official-artwork']?.front_default ||
        pokemon.sprites.front_default ||
        `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

    return (
        <div className="min-h-screen bg-white py-12 px-4 dark:bg-black sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
                <Link
                    href="/"
                    className="mb-8 inline-flex items-center text-blue-600 hover:underline dark:text-blue-400"
                >
                    ← Back to Pokédex
                </Link>

                <div className="overflow-hidden rounded-lg bg-white shadow dark:bg-gray-800">
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex flex-col items-center md:flex-row md:items-start">
                            <div className="flex-shrink-0">
                                <div className="relative h-64 w-64">
                                    <Image
                                        src={imageUrl}
                                        alt={pokemon.name}
                                        width={256}
                                        height={256}
                                        className="object-contain"
                                        unoptimized
                                        priority
                                    />
                                </div>
                            </div>

                            <div className="mt-6 md:mt-0 md:ml-8">
                                <h1 className="text-3xl font-bold capitalize text-gray-900 dark:text-white">
                                    {pokemon.name}
                                </h1>
                                <p className="text-gray-600 dark:text-gray-300">
                                    #{pokemon.id.toString().padStart(3, '0')}
                                </p>

                                <div className="mt-4">
                                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Types</h2>
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {pokemon.types.map((type) => (
                                            <span
                                                key={type.type.name}
                                                className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                            >
                                                {type.type.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <h2 className="text-lg font-medium text-gray-900 dark:text-white">Stats</h2>
                                    <div className="mt-2 space-y-2">
                                        {pokemon.stats.map((stat) => (
                                            <div key={stat.stat.name} className="flex items-center">
                                                <span className="w-32 text-sm font-medium text-gray-600 dark:text-gray-300">
                                                    {stat.stat.name.replace('-', ' ')}
                                                </span>
                                                <div className="h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                                                    <div
                                                        className="h-2.5 rounded-full bg-blue-600"
                                                        style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                                                    />
                                                </div>
                                                <span className="ml-2 w-8 text-sm font-medium text-gray-900 dark:text-white">
                                                    {stat.base_stat}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-2 gap-4">
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Height</h3>
                                        <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                            {(pokemon.height / 10).toFixed(1)} m
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Weight</h3>
                                        <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                            {(pokemon.weight / 10).toFixed(1)} kg
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
