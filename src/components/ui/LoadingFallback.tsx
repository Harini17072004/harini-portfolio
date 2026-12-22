/**
 * Loading Fallback Component
 * Used for Suspense boundaries during lazy route loading
 * Minimal, accessible loading indicator
 */

import { LoaderCircle } from 'lucide-react'

export function LoadingFallback() {
  return (
    <div
      className="flex min-h-[300px] items-center justify-center px-4"
      role="status"
      aria-label="Loading page content"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <LoaderCircle
          className="h-10 w-10 text-brand-600 animate-spin"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-ink-700">Loading...</p>
        <p className="text-xs text-ink-500">Please wait while we load the page</p>
      </div>
    </div>
  )
}

/**
 * Skeleton Loading Fallback
 * For content-heavy pages, shows skeleton placeholders
 */
export function SkeletonFallback() {
  return (
    <div className="space-y-6 px-4" role="status" aria-label="Loading content">
      {/* Hero skeleton */}
      <div className="max-w-6xl mx-auto">
        <div className="h-6 w-48 bg-slate-200 animate-pulse rounded mb-6" />
        <div className="h-12 w-96 bg-slate-200 animate-pulse rounded mb-4" />
        <div className="h-8 w-72 bg-slate-200 animate-pulse rounded mb-8" />
      </div>

      {/* Section skeleton */}
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section heading skeleton */}
        <div className="space-y-3">
          <div className="h-4 w-32 bg-slate-200 animate-pulse rounded" />
          <div className="h-8 w-64 bg-slate-200 animate-pulse rounded" />
          <div className="h-5 w-96 bg-slate-200 animate-pulse rounded" />
        </div>

        {/* Card grid skeleton */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-[16/9] bg-slate-200 animate-pulse rounded-xl" />
              <div className="h-4 w-32 bg-slate-200 animate-pulse rounded" />
              <div className="h-6 w-48 bg-slate-200 animate-pulse rounded" />
              <div className="h-4 w-full bg-slate-200 animate-pulse rounded" />
              <div className="flex gap-2">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="h-6 w-20 bg-slate-200 animate-pulse rounded-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}