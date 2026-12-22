import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

function ScrollToHash() {
  const { hash, pathname } = useLocation()
  const navigationType = useNavigationType()
  const isInitialLoad = useRef(true)

  useEffect(() => {
    // On initial load, don't scroll to top (let browser handle restore)
    if (isInitialLoad.current) {
      isInitialLoad.current = false
      if (hash) {
        const id = hash.replace('#', '')
        const el = document.getElementById(id)
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
        }
      }
      return
    }

    // Handle hash navigation
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
        return
      }
    }

    // For route changes (PUSH/REPLACE), scroll to top
    if (navigationType === 'PUSH' || navigationType === 'REPLACE') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    // For POP (back/forward), let browser handle scroll restoration
  }, [hash, pathname, navigationType])

  return null
}

export function Layout() {
  const mainContentRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    // Focus main content on route change for accessibility
    const mainContent = mainContentRef.current
    if (mainContent) {
      setTimeout(() => {
        mainContent.focus({ preventScroll: true })
      }, 0)
    }
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-white text-ink-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <ScrollToHash />
      <Navbar />
      <main id="main-content" tabIndex={-1} ref={mainContentRef}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}