# Contributing to Pokémon Explorer 🎮

Thank you for your interest in contributing to Pokémon Explorer! This document provides guidelines and information for contributors.

## Getting Started 🚀

### Prerequisites
- Node.js 18.x or higher
- Git
- Familiarity with React, Next.js, and TypeScript

### Setting Up Your Development Environment

1. **Fork the Repository**
   - Click the "Fork" button on the GitLab repository page
   - Clone your fork locally:
     ```bash
     git clone https://gitlab.com/YOUR_USERNAME/coding/next-js/poke-explorer.git
     cd poke-explorer
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Guidelines 📋

### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions (camelCase for variables, PascalCase for components)
- Add JSDoc comments for functions and complex logic
- Ensure all components have proper TypeScript interfaces

### Component Guidelines
- Use functional components with hooks
- Add proper accessibility attributes (ARIA labels, roles)
- Include loading states and error handling
- Follow the existing component structure and patterns

### API Integration
- Use the existing API utilities in `src/lib/api.ts`
- Handle errors gracefully with user-friendly messages
- Implement proper loading states for API calls

## Testing 🧪

### Running Tests
Currently, this project does not have automated tests. When adding tests:

1. Install testing dependencies:
   ```bash
   npm install --save-dev jest @testing-library/react @testing-library/jest-dom
   ```

2. Create test files alongside components with `.test.tsx` extension

3. Run tests:
   ```bash
   npm test
   ```

### Test Guidelines
- Test component rendering and user interactions
- Mock API calls for unit tests
- Test error states and loading states
- Ensure accessibility features are tested

## Submitting Changes 📤

### Commit Messages
Use clear and descriptive commit messages:
- Use present tense ("Add feature" not "Added feature")
- Include the type of change: feat, fix, docs, style, refactor, test, chore
- Example: `feat: add search debouncing functionality`

### Pull Request Process
1. **Update Documentation**
   - Update README.md if adding new features
   - Update component documentation if needed

2. **Run Quality Checks**
   ```bash
   npm run lint
   npm run build
   ```

3. **Create Merge Request**
   - Use a descriptive title
   - Describe the changes and why they're needed
   - Include screenshots for UI changes
   - Link to any relevant issues

4. **Code Review**
   - Respond to review comments promptly
   - Make requested changes
   - Keep the MR focused and atomic

## Bug Reports 🐛

When reporting bugs:
1. Check existing issues first
2. Use the bug report template if available
3. Include:
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (browser, OS)
   - Screenshots if applicable

## Feature Requests 💡

When requesting features:
1. Check existing issues and discussions
2. Provide a clear description of the feature
3. Explain the use case and benefit
4. Consider whether it fits the project scope

## Community Guidelines 🤝

### Communication
- Be respectful and constructive in all interactions
- Welcome newcomers and help them get started
- Focus on what is best for the community

### Code of Conduct
- Follow professional and inclusive communication
- Respect different viewpoints and experiences
- Focus on what is best for the project

## Getting Help 🆘

If you need help:
1. Check the existing documentation
2. Search existing issues and discussions
3. Open a new issue with your question
4. Tag maintainers if you need specific attention

## Recognition 🌟

Contributors are recognized in:
- The contributors list on GitLab
- Release notes for significant contributions
- Special thanks in acknowledgments

---

Thank you for contributing to Pokémon Explorer! Your contributions help make this project better for everyone.
