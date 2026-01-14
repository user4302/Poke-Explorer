# Contributing to Pokémon Explorer 🤝

Thank you for your interest in contributing to Pokémon Explorer! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Feature Requests](#feature-requests)

## Code of Conduct

Please be respectful and professional in all interactions. We're here to learn from each other and build something amazing together.

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- Git installed and configured
- Basic knowledge of React, TypeScript, and Next.js

### Setup
1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Create a new branch for your feature

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the existing code style
   - Add TypeScript types for new code
   - Include comments for complex logic

3. **Test your changes**
   - Run the development server: `npm run dev`
   - Test in different screen sizes
   - Verify accessibility features

4. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature description"
   ```

5. **Push and create a PR**
   ```bash
   git push origin feature/your-feature-name
   ```

## Coding Standards

### TypeScript
- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` types when possible
- Use proper type annotations

### React/Next.js
- Use functional components with hooks
- Follow React best practices
- Use proper prop typing
- Implement proper error boundaries

### Code Style
- Use existing formatting conventions
- Add meaningful comments
- Keep components focused and small
- Use descriptive variable and function names

### Accessibility
- Include proper ARIA labels
- Ensure keyboard navigation
- Test with screen readers
- Use semantic HTML elements

### Performance
- Optimize images and assets
- Use React.memo when appropriate
- Implement proper loading states
- Consider bundle size impact

## Pull Request Process

### Before Submitting
- [ ] Ensure your code follows the project standards
- [ ] Test your changes thoroughly
- [ ] Update documentation if needed
- [ ] Add tests for new features
- [ ] Run linting: `npm run lint`

### PR Description
Include:
- Clear description of changes
- Reason for the changes
- Any breaking changes
- Screenshots if UI changes
- Testing instructions

### Review Process
1. Automated checks must pass
2. Code review by maintainers
3. Address any feedback
4. Merge when approved

## Issue Reporting

### Bug Reports
When reporting bugs, include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, browser, etc.)
- Screenshots if applicable
- Console errors (if any)

### Security Issues
For security vulnerabilities, please:
- Do not open a public issue
- Email: security@example.com
- Include detailed information
- We'll respond within 48 hours

## Feature Requests

### Before Requesting
- Check existing issues and PRs
- Consider if it fits the project scope
- Think about implementation complexity

### Request Format
- Clear title and description
- Use case and benefits
- Possible implementation ideas
- Breaking changes consideration

## Development Guidelines

### Component Structure
```typescript
// Good example
interface ComponentProps {
  // Define props here
}

export function ComponentName({ prop }: ComponentProps) {
  // Component logic
  return <div>{/* JSX */}</div>;
}
```

### API Integration
- Use existing API utilities in `src/lib/api.ts`
- Handle errors gracefully
- Implement proper loading states
- Cache data appropriately with React Query

### Styling
- Use Tailwind CSS classes
- Follow existing design patterns
- Ensure responsive design
- Test dark mode compatibility

## Testing

### Types of Tests
- Unit tests for utilities and hooks
- Component tests for UI components
- Integration tests for user flows
- Accessibility tests

### Testing Guidelines
- Write tests for new features
- Test edge cases and error states
- Use descriptive test names
- Keep tests focused and simple

## Release Process

### Version Management
- Follow semantic versioning
- Update CHANGELOG.md
- Tag releases properly
- Update documentation

### Deployment
- Ensure build passes: `npm run build`
- Test in production environment
- Monitor for issues post-deployment

## Getting Help

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

### Community
- GitHub Discussions
- Discord/Slack community (if available)
- Stack Overflow with project tags

## Recognition

Contributors will be:
- Listed in README.md
- Mentioned in release notes
- Invited to the contributor team (for significant contributions)

Thank you for contributing to Pokémon Explorer! 🎮✨
