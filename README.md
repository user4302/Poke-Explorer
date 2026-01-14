# Pokémon Explorer 🎮

A modern, responsive web application built with Next.js 16 that allows users to explore the complete Pokédex with infinite scrolling, real-time search, and detailed Pokémon information.

![Version](https://img.shields.io/badge/version-0.1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Next.js](https://img.shields.io/badge/Next.js-16.0.6-black.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)

## Features ✨

- **🔍 Real-time Search**: Instantly search through the complete Pokédex with debounced input
- **♾️ Infinite Scrolling**: Seamlessly browse through hundreds of Pokémon with automatic loading
- **📱 Responsive Design**: Optimized experience for desktop, tablet, and mobile devices
- **🌙 Dark Mode Support**: Built-in dark/light theme compatibility
- **⚡ Performance Optimized**: Server-side rendering and intelligent caching with React Query
- **🎨 Beautiful UI**: Modern design with Tailwind CSS and smooth animations
- **📊 Detailed Views**: Comprehensive Pokémon information including stats, types, and measurements
- **♿ Accessible**: Full ARIA support and keyboard navigation

## Tech Stack / Built With 🛠️

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- **UI Library**: [React 19](https://react.dev/) - Modern React with latest features
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- **Data Fetching**: [@tanstack/react-query](https://tanstack.com/query/latest) - Powerful server state management
- **API**: [PokeAPI](https://pokeapi.co/) - Comprehensive Pokémon data API
- **Fonts**: [Geist](https://vercel.com/font/geist) - Modern font family

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager
- Git (for cloning)

## Installation 📥

1. **Clone the repository**
   ```bash
   git clone https://gitlab.com/user4302_Projects/coding/next-js/poke-explorer.git
   cd poke-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Usage / Quick Start ⚡

### Basic Navigation
- **Home Page**: Browse the complete Pokémon list with infinite scrolling
- **Search**: Use the search bar to filter Pokémon by name in real-time
- **Details**: Click any Pokémon card to view detailed information

### Search Features
- Type in the search bar to instantly filter results
- Search is case-insensitive and works with partial names
- Results update automatically as you type with debouncing
- Clear the search using the × button

### Pokémon Details
- View comprehensive stats including HP, Attack, Defense, and more
- See Pokémon types, height, and weight
- Navigate back to the list using the "← Back to Pokédex" link

## Project Structure 📂

```
poke-explorer/
├── public/                 # Static assets and images
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with providers
│   │   ├── page.tsx        # Home page with infinite scroll
│   │   ├── providers.tsx   # React Query provider setup
│   │   └── pokemon/
│   │       └── [name]/
│   │           └── page.tsx # Dynamic Pokémon detail pages
│   ├── components/
│   │   ├── InfinitePokemonList.tsx  # Infinite scroll implementation
│   │   ├── PokemonCard.tsx          # Individual Pokémon card component
│   │   └── PokemonSearch.tsx        # Search functionality
│   ├── hooks/
│   │   └── useDebouncedValue.ts     # Custom debouncing hook
│   ├── lib/
│   │   └── api.ts                   # API utility functions
│   └── types/
│       └── pokemon.ts               # TypeScript type definitions
├── .gitignore            # Git ignore file
├── README.md             # This documentation
├── package.json          # Dependencies and scripts
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Configuration 🔧

### Environment Variables
No environment variables are required for this project as it uses the public PokeAPI.

### Next.js Configuration
The `next.config.ts` file includes:
- Image domain configuration for external Pokémon images
- Optimized build settings

### Tailwind CSS Configuration
- Dark mode support enabled
- Custom theme configuration
- Responsive breakpoints configured

## Development / Running Locally 🏗️

### Development Server
```bash
npm run dev
```
Starts the development server with hot reload at `http://localhost:3000`

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality and style

### Building for Production
```bash
npm run build
```
Creates an optimized production build in the `.next` folder

### Production Server
```bash
npm start
```
Starts the production server (requires build first)

## Testing 🧪

Currently, this project does not include automated tests. To add testing:

1. Install testing dependencies:
   ```bash
   npm install --save-dev jest @testing-library/react @testing-library/jest-dom
   ```

2. Create test files in `__tests__` directories

3. Add test scripts to `package.json`

## Building for Production 🏭

1. **Create production build**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

3. **Static export (optional)**
   ```bash
   npm run build
   npm run export  # If configured for static export
   ```

The build output will be in the `.next` directory and is optimized for production deployment.

## Deployment 🚀

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel will automatically build and deploy your app

### Other Platforms
- **Netlify**: Connect your Git repository and configure build settings
- **AWS Amplify**: Use the AWS Amplify console for React app deployment
- **Docker**: Create a Dockerfile for containerized deployment

### Build Configuration
Ensure your deployment platform supports:
- Node.js 18.x or higher
- Next.js 16 build process
- Static asset serving from the `public` directory

## Contributing 🤝

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Add tests if applicable**
5. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Code Style
- Use TypeScript for all new code
- Follow existing code formatting and naming conventions
- Add comments for complex logic
- Ensure accessibility (ARIA labels, keyboard navigation)

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support & Contact 👋

For any questions, bug reports, feature requests, or security concerns, please open an issue on GitLab: https://gitlab.com/user4302_Projects/coding/next-js/poke-explorer/-/issues. No email or direct messaging support is available.

## Acknowledgments 🙏

- [PokeAPI](https://pokeapi.co/) for providing the comprehensive Pokémon data API
- [Pokémon Company](https://www.pokemon.com/) for the amazing Pokémon franchise
- [Next.js Team](https://nextjs.org/) for the excellent React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- All contributors and users of this project

---

**Built with ❤️ using Next.js and React**
