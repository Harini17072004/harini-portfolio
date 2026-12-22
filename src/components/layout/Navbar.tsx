import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { profile } from '../../data/profile'

const navItems = [
  { label: 'About', href: '/#about' },
  { label: 'Education', href: '/#education' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'
  const [prevLocation, setPrevLocation] = useState(location.key)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLNavElement>(null)
  const [scrolled, setScrolled] = useState(false)

  // Close menu on route change
  if (prevLocation !== location.key) {
    setPrevLocation(location.key)
    if (open) setOpen(false)
  }

  // Track scroll for backdrop effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Focus management: when menu opens, focus first focusable element
  useEffect(() => {
    if (open && mobileNavRef.current) {
      const focusableElements = mobileNavRef.current.querySelectorAll<HTMLElement>(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      )
      if (focusableElements.length > 0) {
        setTimeout(() => {
          focusableElements[0].focus()
        }, 0)
      }
    }
  }, [open])

  const resolveHref = (href: string) => (onHome ? href.replace('/', '') : href)

  const handleMenuToggle = () => {
    const nextOpen = !open
    setOpen(nextOpen)
    if (!nextOpen) {
      menuButtonRef.current?.focus()
    }
  }

  const handleLinkClick = () => {
    if (open) setOpen(false)
  }

  // Check if current hash matches a nav item
  const getActiveSection = () => {
    if (!onHome) return null
    const hash = location.hash.replace('#', '')
    return navItems.find(item => item.href === `/#${hash}`)?.label ?? null
  }

  const activeSection = getActiveSection()

  return (
    <header
      className={`
        sticky top-0 z-50 transition-all duration-200
        ${scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-sm'
          : 'bg-transparent border-b border-transparent'
        }
      `}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label="HD Harini Dasari Developer Portfolio - Go to homepage"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-600 text-sm font-bold text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
            HD
          </span>
          <div className="hidden sm:block">
            <span className="block text-sm font-semibold leading-tight text-ink-900 group-hover:text-brand-700 transition-colors">{profile.name}</span>
            <span className="block text-[11px] text-ink-500">Developer Portfolio</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.label
            return (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className={`
                  relative rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'text-brand-600 bg-brand-50'
                    : 'text-ink-700 hover:bg-slate-50 hover:text-brand-600'
                  }
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2
                `}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-brand-600 rounded-full" aria-hidden="true" />
                )}
              </a>
            )
          })}
          <a
            href={profile.resumeUrl}
            className="ml-2 inline-flex items-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={`
            inline-flex items-center justify-center rounded-lg p-2.5 text-ink-700 transition-all duration-200 md:hidden
            ${scrolled
              ? 'hover:bg-slate-100 border border-slate-200 bg-white/80'
              : 'hover:bg-slate-50 border border-transparent'
            }
          `}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={handleMenuToggle}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          ref={mobileNavRef}
          id="mobile-nav"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden animate-slide-down"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {!onHome && (
              <Link
                to="/"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-700 hover:bg-brand-50 transition-colors"
                onClick={handleLinkClick}
              >
                Home
              </Link>
            )}
            {navItems.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50 hover:text-brand-600 transition-colors"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-700"
              target="_blank"
              rel="noreferrer"
              onClick={handleLinkClick}
            >
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}