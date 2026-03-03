'use client'

import { APP_CONFIG } from '@/constants'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export default function Home() {
  const { user, logout } = useAuth()

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-16 text-center">
      <div className="flex flex-col items-center gap-8">
        {/* Navigation Header */}
        <div className="absolute top-4 right-4 flex gap-2">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {user.displayName || user.email}
              </span>
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
              <Button onClick={logout} variant="ghost">Sign out</Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/login">
                <Button variant="outline">Sign in</Button>
              </Link>
              <Link href="/signup">
                <Button>Sign up</Button>
              </Link>
            </div>
          )}
        </div>
        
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
          
          <div className="rounded-lg bg-card p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-card-foreground">
              Secure Authentication
            </h2>
            <p className="mt-2 text-muted-foreground">
              Firebase Auth with protected routes and token verification
            </p>
          </div>
        </div>
        
        {/* Auth Call-to-Action */}
        {!user && (
          <div className="rounded-lg bg-card p-8 shadow-sm border">
            <h2 className="text-2xl font-semibold text-card-foreground mb-4">
              Get Started Today
            </h2>
            <p className="text-muted-foreground mb-6">
              Join AI2026 and experience the future of web development with our secure, performant platform.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg">Create Account</Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">Sign In</Button>
              </Link>
            </div>
          </div>
        )}
        
        <div className="text-sm text-muted-foreground">
          Version {APP_CONFIG.version} • Ready for development
        </div>
      </div>
    </div>
  )
}
