/**
 * Reduced Motion Context and Hook
 * Provides global reduced motion state and utilities
 */

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

interface ReducedMotionContextValue {
  /** Whether reduced motion is enabled (from media query or user preference) */
  reducedMotion: boolean;
  /** Toggle user preference (persists to localStorage) */
  setReducedMotion: (enabled: boolean) => void;
  /** Reset to system preference */
  resetToSystemPreference: () => void;
  /** Check if user has explicitly set a preference */
  hasUserPreference: boolean;
}

const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(null);

const STORAGE_KEY = 'portfolio-reduced-motion';
const MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Provider component for reduced motion preference
 * Combines system preference with user override
 */
export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const systemReducedMotion = useFramerReducedMotion();
  const [userPreference, setUserPreference] = useState<boolean | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        setUserPreference(JSON.parse(stored));
      }
    } catch {
      // Ignore parsing errors
    }
    setHasHydrated(true);
  }, []);

  // Listen for system preference changes
  useEffect(() => {
    if (!hasHydrated) return;

    const mediaQuery = window.matchMedia(MEDIA_QUERY);
    const handleChange = () => {
      // Only update if user hasn't set explicit preference
      if (userPreference === null) {
        // Force re-render by updating a state that depends on system preference
        // The actual value is computed in reducedMotion below
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [hasHydrated, userPreference]);

  // Compute effective reduced motion value
  const reducedMotion = userPreference !== null ? userPreference : systemReducedMotion;

  const setReducedMotion = useCallback((enabled: boolean) => {
    setUserPreference(enabled);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetToSystemPreference = useCallback(() => {
    setUserPreference(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value: ReducedMotionContextValue = {
    reducedMotion,
    setReducedMotion,
    resetToSystemPreference,
    hasUserPreference: userPreference !== null,
  };

  return (
    <ReducedMotionContext.Provider value={value}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

/**
 * Hook to access reduced motion context
 * Falls back to Framer Motion's hook if provider not used
 */
export function useReducedMotionContext(): ReducedMotionContextValue {
  const context = useContext(ReducedMotionContext);
  // Always call the hook to satisfy rules of hooks
  const framerReducedMotion = useFramerReducedMotion();

  if (context) {
    return context;
  }

  return {
    reducedMotion: framerReducedMotion,
    setReducedMotion: () => {},
    resetToSystemPreference: () => {},
    hasUserPreference: false,
  };
}

/**
 * Hook for components that just need the boolean value
 * Simpler than useReducedMotionContext
 */
export function useReducedMotionValue(): boolean {
  const { reducedMotion } = useReducedMotionContext();
  return reducedMotion;
}

/**
 * CSS class name helper for reduced motion
 * Returns 'reduce-motion' class when reduced motion is active
 */
export function useReducedMotionClass(): string {
  const reducedMotion = useReducedMotionValue();
  return reducedMotion ? 'reduce-motion' : '';
}