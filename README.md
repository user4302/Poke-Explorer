# Pokémon Explorer

A modern Next.js application for exploring Pokémon with real-time search and infinite scroll functionality.

## ✨ Features

- 🔍 Real-time search with debounced input
- ♾️ Infinite scroll for seamless browsing
- 🎨 Responsive design for all devices
- 🌓 Dark mode support
- ⚡ Optimized performance with React Query
- 🎯 Type-safe with TypeScript
- ♿ Accessible UI components

## 🚀 Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://gitlab.com/user4302_Projects/coding/next-js/poke-explorer.git
   cd pokemon-explorer
   ```

2. Install dependencies
   ```bash
   npm install
   # or
   yarn
   # or
   pnpm install
   ```

3. Start the development server
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type checking
- [TanStack Query](https://tanstack.com/query) - Data fetching and state management
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [PokeAPI](https://pokeapi.co/) - Pokémon data

## 📂 Project Structure

```
src/
├── app/                  # App router
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── pokemon/[name]/   # Dynamic route for Pokémon details
├── components/           # Reusable components
│   ├── PokemonCard.tsx   # Pokémon card component
│   ├── PokemonSearch.tsx # Search component
│   └── InfinitePokemonList.tsx # Infinite scroll list
├── hooks/                # Custom hooks
│   └── useDebouncedValue.ts # Debounce hook
├── lib/                  # Utility functions
│   └── api.ts            # API client
└── types/                # TypeScript types
    └── pokemon.ts        # Pokémon type definitions
```

## 📝 Documentation

### Hooks

- [useDebouncedValue](cci:1://file:///d:/Projects/Web/NextJS/poke-view/src/hooks/useDebouncedValue.ts:2:0-44:1) - Custom hook for debouncing input values

### Components

- [PokemonSearch](cci:1://file:///d:/Projects/Web/NextJS/poke-view/src/components/PokemonSearch.tsx:9:0-131:1) - Search input with debounced filtering
- [PokemonCard](cci:1://file:///d:/Projects/Web/NextJS/poke-view/src/components/PokemonCard.tsx:25:0-68:1) - Card component for displaying Pokémon information
- [InfinitePokemonList](cci:1://file:///d:/Projects/Web/NextJS/poke-view/src/components/InfinitePokemonList.tsx:10:0-147:1) - Infinite scroll list of Pokémon

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for the Pokémon data
- [Next.js](https://nextjs.org/) for the awesome framework
- [Netlify](https://netlify.com/) for deployment

---

Made with ❤️