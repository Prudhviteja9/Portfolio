# Contributing to Portfolio

Thank you for your interest in contributing to the Portfolio project! This document provides guidelines and instructions for contributing.

## Code of Conduct

This project adheres to the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git
- GitHub account

### Fork & Setup

1. **Fork the repository**
   - Click the "Fork" button on GitHub

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Portfolio.git
   cd Portfolio
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/Prudhviteja9/Portfolio.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the Project

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run tests
npm test

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

### Branching Strategy

- `main` - Production-ready code
- `final` - Development branch
- `docs/beautify` - Documentation improvements
- `feature/*` - New features
- `fix/*` - Bug fixes
- `refactor/*` - Code refactoring
- `docs/*` - Documentation updates

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation only
- `style:` Code style changes (formatting, missing semicolons, etc)
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Adding tests
- `chore:` Build process, dependencies, etc

**Examples:**
```bash
git commit -m "feat(components): add ProjectCard component"
git commit -m "fix(styles): correct responsive padding on mobile"
git commit -m "docs: update README with new features"
git commit -m "test: add tests for Header component"
```

## Making Changes

### Code Style

- Use **TypeScript** for type safety
- Follow ESLint and Prettier configurations
- Use functional components with React hooks
- Write meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Component Guidelines

1. **File Structure**
   ```
   components/
   ├── MyComponent.tsx
   ├── MyComponent.module.css
   └── __tests__/
       └── MyComponent.test.tsx
   ```

2. **TypeScript Props**
   ```typescript
   interface MyComponentProps {
     title: string;
     onClick: () => void;
     disabled?: boolean;
   }
   
   export const MyComponent: React.FC<MyComponentProps> = ({
     title,
     onClick,
     disabled = false,
   }) => {
     return <button onClick={onClick}>{title}</button>;
   };
   ```

3. **Styling**
   - Use Tailwind CSS utility classes
   - Use CSS modules for component-scoped styles
   - Avoid inline styles

### Testing

- Write tests for new features
- Maintain test coverage above 80%
- Use Jest and React Testing Library
- Tests should be in `__tests__` directory or `.test.tsx` files

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

## Pull Request Process

### Before Submitting

1. **Sync with upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run all checks**
   ```bash
   npm run lint:fix    # Fix linting issues
   npm run format      # Format code
   npm test            # Run tests
   npm run build       # Build for production
   ```

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat(feature): add new feature"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

### Creating a Pull Request

1. Go to GitHub and click "New Pull Request"
2. Select base branch (usually `final`)
3. Select your feature branch
4. Fill out the PR template:
   - **Title**: Brief description following conventional commits
   - **Description**: Detailed explanation of changes
   - **Fixes**: Link any related issues
   - **Testing**: Describe how to test changes
   - **Checklist**: Complete the checklist

### PR Requirements

- [ ] Follows code style and conventions
- [ ] All tests pass
- [ ] Added/updated tests for new functionality
- [ ] Updated documentation if needed
- [ ] No console errors or warnings
- [ ] Commits are well-organized and message format is correct
- [ ] PR description clearly explains changes

### Code Review

- Be open to feedback
- Respond to review comments
- Make requested changes and push updates
- Keep conversation respectful and professional

## Reporting Issues

### Bug Reports

1. Check if issue already exists
2. Use bug report template
3. Include:
   - Clear title and description
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Environment (OS, Node version, browser)
   - Screenshots if applicable

### Feature Requests

1. Use feature request template
2. Describe use case and benefits
3. Provide examples or mockups
4. Be open to discussion and refinement

## Documentation

- Update README.md for user-facing changes
- Update ARCHITECTURE.md for structural changes
- Add inline code comments for complex logic
- Keep documentation up-to-date
- Use clear, concise language

## Development Tools

### Recommended IDE Setup

**VS Code Extensions:**
- ESLint
- Prettier - Code formatter
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin
- Thunder Client (REST client)

### Debugging

```bash
# Debug mode
node --inspect-brk node_modules/next/dist/bin/next dev
```

## Getting Help

- Read the [ARCHITECTURE.md](ARCHITECTURE.md)
- Check [existing issues and discussions](https://github.com/Prudhviteja9/Portfolio/issues)
- Ask questions in issues with `question` label
- Read through existing pull requests

## Recognition

Contributors will be recognized in:
- README.md Acknowledgments section
- GitHub Contributors page
- Releases notes for major contributions

## License

By contributing, you agree that your contributions will be licensed under its MIT License.

## Questions?

Feel free to reach out:
- Open an issue
- Start a discussion
- Check existing documentation

Thank you for contributing! 🌟
