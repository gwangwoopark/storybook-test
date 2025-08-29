# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

This is a pnpm monorepo using Turborepo for orchestration. All commands should be run from the repository root.

### Core Development Tasks
- `pnpm dev` - Start all development servers (Next.js app + Storybook)
- `pnpm build` - Build all packages and applications
- `pnpm lint` - Lint all packages and applications
- `pnpm format` - Format code using Prettier

### Package-Specific Commands
- `pnpm --filter web dev` - Run Next.js development server only
- `pnpm --filter @workspace/ui storybook` - Run Storybook development server
- `pnpm --filter @workspace/ui build-storybook` - Build Storybook for production
- `pnpm --filter web typecheck` - Type-check the web application
- `pnpm --filter web lint:fix` - Auto-fix linting issues in web app

### Testing
- Storybook tests are configured with Vitest and run via the Storybook addon
- Tests run in browser environment using Playwright/Chromium
- Stories are automatically tested based on Storybook configuration

## Architecture Overview

This is a monorepo structured as follows:

### Workspace Structure
- `apps/web/` - Next.js 15 application (main consumer)
- `packages/ui/` - Shared UI component library with Storybook
- `packages/eslint-config/` - Shared ESLint configurations
- `packages/typescript-config/` - Shared TypeScript configurations

### UI Package Architecture
The `@workspace/ui` package is the core component library:
- **Components**: Located in `packages/ui/src/components/` - uses shadcn/ui patterns
- **Utilities**: Core utilities in `packages/ui/src/lib/utils.ts`
- **Styles**: Global CSS in `packages/ui/src/styles/globals.css`
- **Hooks**: Shared React hooks in `packages/ui/src/hooks/`
- **Stories**: Storybook stories in `packages/ui/src/stories/`

### Component System
- Uses shadcn/ui design system with Radix UI primitives
- Tailwind CSS v4 for styling with CSS variables for theming
- Components follow the compound component pattern
- Dark/light theme support via `next-themes`
- Icon system using Lucide React

### Import Patterns
- UI components: `import { Button } from "@workspace/ui/components/button"`
- Utilities: `import { cn } from "@workspace/ui/lib/utils"`
- Styles: `import "@workspace/ui/globals.css"`

## Adding New Components

To add shadcn/ui components to the UI package:
```bash
pnpm dlx shadcn@latest add [component-name] -c apps/web
```

This places components in `packages/ui/src/components/` and they become available to all workspace packages.

## Configuration Notes

- **Turbo**: Configured for optimal caching and parallel execution
- **TypeScript**: Strict mode enabled across all packages
- **ESLint**: Extended Next.js configuration with Storybook plugin for UI package
- **Storybook**: v9 with Vite builder, includes accessibility and documentation addons
- **Package Manager**: Uses pnpm with workspace protocol for internal dependencies