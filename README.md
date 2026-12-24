# Xingyu Bian | Portfolio

[![Deploy](https://github.com/therealcyberlord/Personal-Portfolio/actions/workflows/deploy-react-app.yml/badge.svg)](https://github.com/therealcyberlord/Personal-Portfolio/actions)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Source code for [xingyubian.com](https://xingyubian.com), the personal portfolio of Xingyu Bian.

## Overview

| Route       | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `/`         | Interactive, scripted chat introducing background, skills, and featured work |
| `/projects` | Portfolio of selected projects                                              |
| `/resume`   | Professional experience and education timeline                              |
| `/blog`     | List of blog posts                                                          |
| `*`         | Custom 404 page with a playable browser game                                |

## Tech Stack

- **Framework:** React 19 with TypeScript (strict mode)
- **Build tooling:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router (`HashRouter`, for GitHub Pages compatibility)
- **Icons:** Lucide React, React Icons
- **CI/CD:** GitHub Actions and GitHub Pages

## Getting Started

### Prerequisites

- Node.js (current LTS)
- npm

### Installation

```bash
git clone https://github.com/therealcyberlord/Personal-Portfolio.git
cd Personal-Portfolio
npm install
npm run dev
```

### Scripts

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the local development server               |
| `npm run build`   | Run the type checker and create a production build in `dist/` |
| `npm run lint`    | Lint the codebase (zero warnings allowed)        |
| `npm run preview` | Serve the production build locally               |

## Project Structure

```
src/
├── components/     # Shared UI components
│   └── chat/       # Home page chat: topics, answers, state reducer
├── pages/          # Route-level pages (Home, Projects, Resume, NotFound)
├── data/           # Site content: projects, resume, metadata
├── hooks/          # Custom React hooks
├── utils/          # Date and duration helpers
├── App.tsx         # Route definitions
└── main.tsx        # Application entry point
public/images/      # Static image assets
```

Site content is kept separate from presentation. Projects and resume entries live in `src/data/`, and chat content lives in `src/components/chat/`. Imports use the `@/` alias, which maps to `src/`.

## Deployment

Pushes to `main` start a GitHub Actions workflow that installs dependencies with `npm ci`, builds the site, and publishes `dist/` to GitHub Pages. The custom domain is configured in `CNAME`.

## License

Released under the [MIT License](LICENSE).
