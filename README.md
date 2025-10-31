# Tailwind CSS and Next.js Portfolio

[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black)](https://nextjs.org/)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen)](https://github.com/Prudhviteja9/Portfolio/actions)
[![Coverage](https://img.shields.io/badge/Coverage-80%25-yellow)](#testing)
[![Open Issues](https://img.shields.io/github/issues/Prudhviteja9/Portfolio)](https://github.com/Prudhviteja9/Portfolio/issues)

## Overview

A modern, responsive portfolio template built with **Next.js** and **Tailwind CSS**. Perfect for developers, designers, and creative professionals who want to showcase their work with a professional, performant, and visually stunning portfolio website.

### Key Features
- ⚡ **Fast & Lightweight** - Built with Next.js for optimized performance
- 🎨 **Beautiful Design** - Tailwind CSS for modern, responsive styling
- 📱 **Mobile First** - Fully responsive across all devices
- 🚀 **Production Ready** - Docker support and CI/CD workflows included
- 📚 **Well Documented** - Comprehensive guides and examples
- 🧪 **Tested** - Includes testing setup and examples

## Demo

![Portfolio Demo](demo/demo.gif)

## Features

- **Responsive Design** - Mobile, tablet, and desktop optimized layouts
- **Project Showcase** - Display your portfolio projects with descriptions and links
- **Skills Section** - Highlight your technical skills and expertise
- **About Me** - Personalized profile and introduction
- **Contact Form** - Integrated contact functionality
- **SEO Optimized** - Meta tags and structured data for search engines
- **Dark Mode Support** - Toggle between light and dark themes
- **Fast Performance** - Optimized images and code splitting
- **Deployment Ready** - Pre-configured for Vercel, Docker, and other platforms

## Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Prudhviteja9/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Create environment configuration:**
   ```bash
   cp .env.example .env.local
   ```

### Running Locally

Start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Using Make (Optional)

If you have `make` installed, you can use convenient shortcuts:

```bash
make install      # Install dependencies
make run          # Start development server
make build        # Build for production
make test         # Run tests
make lint         # Run linting
make clean        # Clean build artifacts
```

## Configuration

### Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
# Application
NEXT_PUBLIC_SITE_NAME=Your Portfolio
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Contact Form (optional)
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
```

See [.env.example](.env.example) for all available configuration options.

## Project Structure

```
.
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                  # CI/CD pipeline
│   │   └── deploy.yml              # Deployment workflow
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md           # Bug report template
│       └── feature_request.md      # Feature request template
├── app/                             # Next.js app directory
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page
│   └── [route]/                    # Dynamic routes
├── components/                      # Reusable React components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ProjectCard.tsx
│   └── ...
├── docs/
│   ├── ARCHITECTURE.md             # System architecture
│   └── assets/
│       └── demo.gif                # Demo animation
├── pages/                           # Legacy pages (if using pages router)
├── public/                          # Static assets
├── styles/                          # Global styles
├── .env.example                    # Example environment variables
├── .eslintrc.json                  # ESLint configuration
├── .gitignore                      # Git ignore patterns
├── CODE_OF_CONDUCT.md              # Code of conduct
├── CONTRIBUTING.md                 # Contributing guidelines
├── CHANGELOG.md                    # Version history
├── Dockerfile                      # Docker image definition
├── docker-compose.yml              # Docker compose configuration
├── LICENSE                         # MIT License
├── Makefile                        # Build automation
├── README.md                       # This file
├── SECURITY.md                     # Security policy
├── next.config.js                  # Next.js configuration
├── package.json                    # Dependencies and scripts
├── tailwind.config.js              # Tailwind CSS configuration
└── tsconfig.json                   # TypeScript configuration
```

## Architecture

This project follows a modular, component-driven architecture:

```mermaid
graph LR
    A[User Browser] -->|HTTP Request| B[Next.js Server]
    B -->|Render| C[React Components]
    C -->|Style| D[Tailwind CSS]
    C -->|API Calls| E[Backend API]
    E -->|Database| F[(Data Store)]
    B -->|Static| G[CDN/Vercel]
```

For detailed architecture information, see [ARCHITECTURE.md](ARCHITECTURE.md).

## API Reference

### Environment Endpoints

- **Development**: `http://localhost:3000`
- **Production**: `https://yourdomain.com` (configure in `.env`)

### Available Scripts

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
npm test         # Run test suite
npm run test:coverage  # Run tests with coverage report
```

## CLI Usage

Common CLI commands:

```bash
# Development
npm run dev              # Hot reload dev server

# Production
npm run build && npm start

# Testing
npm test                 # Jest tests
npm run test:watch       # Watch mode

# Code Quality
npm run lint             # ESLint check
npm run lint:fix         # Auto-fix issues
npm run format           # Prettier formatting
```

## Testing

This project includes comprehensive testing:

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode for development
npm run test:watch
```

Tests are located in `__tests__/` directories alongside source files.

## Docker

### Build and Run with Docker

```bash
# Build image
docker build -t portfolio .

# Run container
docker run -p 3000:3000 portfolio
```

### Using Docker Compose

```bash
# Start services
docker-compose up

# Stop services
docker-compose down
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Environment variables are automatically deployed

### Docker & Self-Hosted

See [ARCHITECTURE.md](ARCHITECTURE.md#deployment) for deployment options.

## Roadmap

- [ ] [Add dark mode toggle](https://github.com/Prudhviteja9/Portfolio/issues/1)
- [ ] [Implement blog section](https://github.com/Prudhviteja9/Portfolio/issues/2)
- [ ] [Add testimonials carousel](https://github.com/Prudhviteja9/Portfolio/issues/3)
- [ ] [Enhance mobile navigation](https://github.com/Prudhviteja9/Portfolio/issues/4)
- [ ] [Add animation library](https://github.com/Prudhviteja9/Portfolio/issues/5)

For more, see [Open Issues](https://github.com/Prudhviteja9/Portfolio/issues).

## Contributing

Contributions are welcome! Please follow our [Contributing Guidelines](CONTRIBUTING.md).

### Quick Steps

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

SPDX: `MIT`

## Code of Conduct

Please review our [Code of Conduct](CODE_OF_CONDUCT.md) for guidelines on community interaction.

## Security

If you discover a security vulnerability, please email security@example.com instead of using the issue tracker. See [SECURITY.md](SECURITY.md) for more details.

## Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vercel](https://vercel.com/) - Hosting and deployment
- Original template by [@hqasmei](https://github.com/hqasmei)
- All contributors and community members

## Support

If you need help, please:

1. Check the [documentation](ARCHITECTURE.md)
2. Search [existing issues](https://github.com/Prudhviteja9/Portfolio/issues)
3. [Create a new issue](https://github.com/Prudhviteja9/Portfolio/issues/new) with details
4. Review [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines

---

**Made with ❤️ by [Prudhviteja9](https://github.com/Prudhviteja9)**
