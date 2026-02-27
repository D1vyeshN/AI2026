import { APP_CONFIG } from '@/constants'

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16 text-center">
      <div className="flex flex-col items-center gap-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            {APP_CONFIG.name}
          </h1>
          <p className="max-w-150 text-lg text-muted-foreground">
            {APP_CONFIG.description}
          </p>
        </div>
        
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="rounded-lg bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-card-foreground">
              Performance First
            </h2>
            <p className="mt-2 text-muted-foreground">
              Server Components by default, minimal client-side JavaScript
            </p>
          </div>
          
          <div className="rounded-lg bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-card-foreground">
              Modern Stack
            </h2>
            <p className="mt-2 text-muted-foreground">
              Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui
            </p>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Version {APP_CONFIG.version} • Ready for development
        </div>
      </div>
    </div>
  )
}
