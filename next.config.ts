import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'raw.githubusercontent.com',
      'pokeapi.co',
      'assets.pokemon.com'
    ],
  },
};

export default nextConfig;
