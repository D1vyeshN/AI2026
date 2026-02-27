# AI2026

Performance-first Next.js application with modern tooling.

## 🚀 Features

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS 4** for styling
- **shadcn/ui** components
- **ESLint + Prettier** for code quality
- **Environment validation** with Zod
- **Performance optimizations** built-in

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
├── components/
│   ├── ui/             # shadcn/ui components
│   └── features/       # Feature-specific components
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── types/              # TypeScript type definitions
├── constants/          # Application constants
└── utils/              # Utility functions
```

## 🛠️ Development

### Prerequisites

- Node.js 20+
- npm or yarn

### Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## 🎯 Performance Rules

- **Server Components by default** - Only use client components when necessary
- **Minimal client-side JavaScript** - Keep initial bundle size small
- **No axios** - Use native fetch API
- **No large libraries** - Prefer smaller, focused packages
- **Optimized images** - Automatic WebP/AVIF conversion
- **Code splitting** - Intelligent bundle splitting
- **Performance monitoring** - Built-in performance utilities

## 🔧 Configuration

### Environment Variables

Edit `.env.local` to configure your environment:

```env
NODE_ENV=development
PORT=3000
```

### Adding New Environment Variables

1. Add to `.env.example`
2. Update `src/lib/env.ts` with Zod schema
3. Use `envConfig.VARIABLE_NAME` in your code

## 📦 Adding Components

### shadcn/ui Components

```bash
npx shadcn@latest add button
```

### Feature Components

Create in `src/components/features/` with this structure:

```tsx
'use client' // Only if needed

import { Button } from '@/components/ui/button'

export function MyFeature() {
  return <Button>Click me</Button>
}
```

## 🚀 Performance Tips

1. **Use Server Components** by default
2. **Lazy load** heavy components with `React.lazy()`
3. **Optimize images** with Next.js Image component
4. **Use performance utilities** from `src/utils/performance.ts`
5. **Monitor bundle size** with webpack bundle analyzer

## 📝 License

MIT License - see LICENSE file for details.
