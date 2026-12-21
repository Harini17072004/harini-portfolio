import { useEffect, useState } from 'react'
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

  if (prevLocation !== location.key) {
    setPrevLocation(location.key)
    if (open) setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const resolveHref = (href: string) => (onHome ? href.replace('/', '') : href)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group inline-flex items-center gap-2 rounded-lg" aria-label="Go to homepage">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-600 text-sm font-bold text-white shadow-sm">
            HD
          </span>
          <div className="hidden sm:block">
            <span className="block text-sm font-semibold leading-tight text-ink-900 group-hover:text-brand-700">{profile.name}</span>
            <span className="block text-[11px] text-ink-500">Developer Portfolio</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-slate-50 hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            className="ml-3 inline-flex items-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2.5 text-ink-700 hover:bg-slate-50 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {!onHome && (
              <Link to="/" className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-700 hover:bg-brand-50" onClick={() => setOpen(false)}>
                Home
              </Link>
            )}
            {navItems.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-slate-50 hover:text-brand-600"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
