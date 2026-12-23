/**
 * TechnologyEcosystem - Premium floating 3D technology ecosystem
 * CSS 3D transforms + SVG + Framer Motion (existing dep). No new runtime deps.
 * Respects prefers-reduced-motion, pauses when offscreen/hidden.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { getSkillById, getProjectsForSkill } from '../../lib/skillProjectMap'

type FeaturedTech = {
  id: string
  name: string
  projectCount: number
  icon: (props: { className?: string }) => ReactElement
  accent: string
  accentSoft: string
  accentBorder: string
}

const FEATURED_IDS = [
  'python',
  'react',
  'fastapi',
  'numpy',
  'machine-learning-fundamentals',
  'rest-apis',
] as const

function PythonIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M12 2c-2.5 0-4.5.4-4.5 2.8V7h4.5v.8H5.8C3.4 7.8 2 9 2 12s1.2 4.2 3.8 4.2H8v-2.1c0-2.1 1.7-3.8 3.8-3.8h4.4c1.5 0 2.8-1.2 2.8-2.8V4.8C19 3.2 17.6 2 15.2 2H12Z" fill="#3776AB"/>
      <path d="M12 22c2.5 0 4.5-.4 4.5-2.8V17H12v-.8h6.2c2.4 0 3.8-1.2 3.8-4.2s-1.2-4.2-3.8-4.2H16v2.1c0 2.1-1.7 3.8-3.8 3.8H7.8C6.3 14.7 5 15.9 5 17.5v2.7C5 20.8 6.4 22 8.8 22H12Z" fill="#FFD43B"/>
      <circle cx="9.2" cy="5.2" r="0.9" fill="#fff"/>
      <circle cx="14.8" cy="18.8" r="0.9" fill="#fff"/>
    </svg>
  )
}
function ReactIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="#61DAFB" strokeWidth="1.1">
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB" stroke="none"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/>
    </svg>
  )
}
function FastApiIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="9" fill="#05998B"/>
      <path d="M12 6.2 9 12.4h2.3l-.7 5.4L15 10.9h-2.4L13.8 6.2H12Z" fill="#fff"/>
    </svg>
  )
}
function NumpyIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M11 2 4 5.2 11 8.5l7-3.3L11 2Z" fill="#4DABCF"/>
      <path d="M4 6.7v9.1l6.3 3.2V9.9L4 6.7Z" fill="#4D77CF"/>
      <path d="m11.7 9.9 2.1 1v2.1l2-1V9.9l2.2-1.1v9.2l-6.3 3V9.9Z" fill="#4DABCF"/>
    </svg>
  )
}
function MlIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M12 3.5a3 3 0 0 0-2.7 1.7 2.8 2.8 0 0 0-3.1 2.7 2.6 2.6 0 0 0-1.2 4.1A2.6 2.6 0 0 0 6.2 16a2.8 2.8 0 0 0 3.1 2.8A3 3 0 0 0 12 20.5a3 3 0 0 0 2.7-1.7 2.8 2.8 0 0 0 3.1-2.8 2.6 2.6 0 0 0 1.2-4 2.6 2.6 0 0 0-1.2-4.1 2.8 2.8 0 0 0-3.1-2.7A3 3 0 0 0 12 3.5Z" stroke="#7C3AED" strokeWidth="1.4" fill="#F3E8FF"/>
      <path d="M9 10.2h1.4l1.1 1.8 1.1-1.8H14M9 14v-3.8M15 14v-3.8" stroke="#7C3AED" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="7.4" cy="9.3" r=".7" fill="#A78BFA"/><circle cx="16.6" cy="9.3" r=".7" fill="#A78BFA"/><circle cx="12" cy="16.2" r=".7" fill="#A78BFA"/>
    </svg>
  )
}
function RestApiIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="2.5" y="5" width="19" height="14" rx="3" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.3"/>
      <path d="M7 9.2 5.3 12 7 14.8M17 9.2l1.7 2.8-1.7 2.8M10.2 15l1.3-6" stroke="#4F46E5" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const ICONS: Record<string, FeaturedTech['icon']> = {
  python: PythonIcon,
  react: ReactIcon,
  fastapi: FastApiIcon,
  numpy: NumpyIcon,
  'machine-learning-fundamentals': MlIcon,
  'rest-apis': RestApiIcon,
}
const ACCENTS: Record<string, { accent: string; soft: string; border: string }> = {
  python: { accent: '#3776AB', soft: '#EFF6FF', border: '#BFDBFE' },
  react: { accent: '#0891B2', soft: '#ECFEFF', border: '#A5F3FC' },
  fastapi: { accent: '#059669', soft: '#ECFDF5', border: '#A7F3D0' },
  numpy: { accent: '#4F46E5', soft: '#EEF2FF', border: '#C7D2FE' },
  'machine-learning-fundamentals': { accent: '#7C3AED', soft: '#F5F3FF', border: '#DDD6FE' },
  'rest-apis': { accent: '#4338CA', soft: '#EEF2FF', border: '#C7D2FE' },
}

// Desktop positions (percent) around center. Manually tuned for balance.
const POSITIONS = [
  { left: 50, top: 7  },   // top
  { left: 84, top: 25 },   // top-right
  { left: 86, top: 68 },   // bottom-right
  { left: 50, top: 88 },   // bottom
  { left: 14, top: 68 },   // bottom-left
  { left: 16, top: 25 },   // top-left
]

export function TechnologyEcosystem() {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const [isOffscreen, setIsOffscreen] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  const featured = useMemo<FeaturedTech[]>(() => {
    return FEATURED_IDS.map((id) => {
      const skill = getSkillById(id)
      const accent = ACCENTS[id]
      return {
        id,
        name: skill?.name ?? id,
        projectCount: getProjectsForSkill(id).length,
        icon: ICONS[id],
        accent: accent.accent,
        accentSoft: accent.soft,
        accentBorder: accent.border,
      }
    })
  }, [])

  const motionPaused = !!reduce || paused || isOffscreen || isHidden

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => setIsOffscreen(!entry.isIntersecting), { rootMargin: '80px' })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onVis = () => setIsHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || motionPaused) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    setParallax({ x: x * 6, y: y * 6 })
  }, [reduce, motionPaused])

  const handlePointerLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 })
    setActiveId(null)
  }, [])

  const reset = useCallback(() => {
    setParallax({ x: 0, y: 0 })
    setActiveId(null)
    setPaused(false)
  }, [])

  const floatStyle = (i: number): React.CSSProperties => {
    if (motionPaused) return {}
    const dur = 5.5 + (i % 3) * 0.7
    const delay = i * 0.35
    return {
      animation: `eco-float ${dur}s ease-in-out ${delay}s infinite`,
    }
  }

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[34rem]" aria-label="Technology ecosystem">
      {/* Controls */}
      {!reduce && (
      <div className="mb-3 hidden min-[520px]:flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-ink-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-pressed={paused}
          aria-label={paused ? 'Resume animation' : 'Pause animation'}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-2 text-xs font-medium text-ink-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          aria-label="Reset interaction"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
      )}

      {reduce ? (
        <div aria-label="Technology ecosystem visualization - static view">
          <div className="mx-auto mb-4 flex justify-center">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/70 shadow-[0_16px_40px_-15px_rgba(79,70,229,0.4),inset_0_-8px_24px_rgba(79,70,229,0.14),inset_0_10px_20px_rgba(255,255,255,0.95)]" style={{ background: 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.98) 0%, rgba(238,242,255,0.96) 28%, rgba(199,210,254,0.92) 58%, rgba(165,180,252,0.88) 100%)' }}>
              <div className="text-center"><span className="block text-2xl font-extrabold tracking-tight text-brand-700">HD</span><span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.2em] text-ink-500">Tech Stack</span></div>
            </div>
          </div>
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3 sm:grid-cols-3">
            {featured.map((tech) => {
              const Icon = tech.icon
              return (
                <a key={`s-${tech.id}`} href={`/?skill=${tech.id}#projects`} className="flex min-h-[56px] items-center gap-3 rounded-2xl border bg-white/85 px-3 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2" style={{ borderColor: tech.accentBorder }} aria-label={`${tech.name}: ${tech.projectCount} project${tech.projectCount === 1 ? '' : 's'}. View related projects.`}>
                  <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border bg-white" style={{ borderColor: tech.accentBorder }}><Icon className="h-7 w-7" /></span>
                  <span className="min-w-0"><span className="block truncate text-sm font-semibold text-ink-900">{tech.name}</span><span className="block text-[11px] font-medium" style={{ color: tech.accent }}>{tech.projectCount} project{tech.projectCount === 1 ? '' : 's'}</span></span>
                </a>
              )
            })}
          </div>
        </div>
      ) : (
      <>
      {/* Desktop / tablet ecosystem */}
      <div
        className="relative hidden min-[520px]:block"
        style={{ perspective: '1200px' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        role="region"
        aria-label="Interactive technology ecosystem"
      >
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[32rem]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={reduce ? { rotateX: 0, rotateY: 0 } : { rotateX: -parallax.y * 0.6, rotateY: parallax.x * 0.6 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.5 }}
        >
          {/* soft backdrop */}
          <div className="pointer-events-none absolute inset-[8%] rounded-full bg-gradient-to-br from-brand-100/50 via-white/40 to-accent-100/50 blur-2xl" aria-hidden="true" />

          {/* Orbital paths */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="orbitFade" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.05" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="34" fill="none" stroke="url(#orbitFade)" strokeWidth="0.4" />
            <circle cx="50" cy="50" r="34" fill="none" stroke="#c7d2fe" strokeWidth="0.3" strokeDasharray="1.5 2.5" opacity="0.8" />
            <circle cx="50" cy="50" r="22" fill="none" stroke="#e9d5ff" strokeWidth="0.3" strokeDasharray="1 2" opacity="0.7" />
            {/* Connection lines */}
            {featured.map((tech, i) => {
              const p = POSITIONS[i]
              const active = activeId === tech.id
              return (
                <line
                  key={`line-${tech.id}`}
                  x1="50" y1="50" x2={p.left} y2={p.top}
                  stroke={active ? tech.accent : '#c7d2fe'}
                  strokeWidth={active ? 0.7 : 0.35}
                  strokeDasharray={active ? 'none' : '2 2'}
                  opacity={active ? 0.9 : 0.45}
                  style={{ transition: 'stroke 180ms ease, stroke-width 180ms ease, opacity 180ms ease' }}
                />
              )
            })}
            {/* small nodes on orbit */}
            {featured.map((tech, i) => {
              const p = POSITIONS[i]
              return <circle key={`node-${tech.id}`} cx={p.left} cy={p.top} r="0.9" fill={activeId === tech.id ? tech.accent : '#a5b4fc'} opacity={activeId === tech.id ? 0.9 : 0.45} />
            })}
          </svg>

          {/* Central HD sphere */}
          <div className="absolute left-1/2 top-1/2 z-10" style={{ transform: 'translate(-50%, -50%) translateZ(40px)' }}>
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full sm:h-40 sm:w-40">
              {/* outer glow */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-brand-300/30 to-accent-300/30 blur-xl" aria-hidden="true" />
              {/* sphere body */}
              <div
                className="absolute inset-0 rounded-full border border-white/70 shadow-[0_20px_50px_-15px_rgba(79,70,229,0.45),inset_0_-10px_30px_rgba(79,70,229,0.18),inset_0_10px_24px_rgba(255,255,255,0.95)]"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.98) 0%, rgba(238,242,255,0.96) 28%, rgba(199,210,254,0.92) 58%, rgba(165,180,252,0.88) 100%)',
                }}
                aria-hidden="true"
              />
              {/* highlight */}
              <div className="absolute left-[18%] top-[14%] h-10 w-14 rounded-full bg-white/70 blur-md" aria-hidden="true" />
              <div className="absolute bottom-[16%] right-[16%] h-8 w-10 rounded-full bg-accent-300/30 blur-md" aria-hidden="true" />
              {/* ring */}
              <div className="absolute inset-[10%] rounded-full border border-brand-200/60" aria-hidden="true" />
              <div className="relative text-center">
                <span className="block text-3xl font-extrabold tracking-tight text-brand-700 sm:text-4xl">HD</span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-500">Tech Stack</span>
              </div>
            </div>
          </div>

          {/* Floating technology cards */}
          {featured.map((tech, i) => {
            const p = POSITIONS[i]
            const Icon = tech.icon
            const active = activeId === tech.id
            return (
              <div
                key={tech.id}
                className="absolute z-20"
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div style={floatStyle(i)}>
                  <a
                    href={`/?skill=${tech.id}#projects`}
                    className="group flex w-[8.5rem] items-center gap-2.5 rounded-2xl border bg-white/80 px-3 py-2.5 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.35)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(79,70,229,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:w-[9.25rem]"
                    style={{
                      borderColor: active ? tech.accent : tech.accentBorder,
                      backgroundColor: active ? tech.accentSoft : 'rgba(255,255,255,0.82)',
                      transform: active ? 'translateY(-2px)' : undefined,
                    }}
                    aria-label={`${tech.name}: ${tech.projectCount} project${tech.projectCount === 1 ? '' : 's'}. View related projects.`}
                    onMouseEnter={() => setActiveId(tech.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(tech.id)}
                    onBlur={() => setActiveId(null)}
                  >
                    <span
                      className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border bg-white shadow-sm"
                      style={{ borderColor: tech.accentBorder }}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-semibold leading-tight text-ink-900">{tech.name}</span>
                      <span className="mt-0.5 block text-[11px] font-medium" style={{ color: tech.accent }}>
                        {tech.projectCount} project{tech.projectCount === 1 ? '' : 's'}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            )
          })}
        </motion.div>
        <p className="mt-3 text-center text-xs text-ink-500">
          Hover or focus a technology to highlight it. Select a card to view related projects.
        </p>
      </div>

      {/* Mobile / narrow: lightweight accessible grid (no 3D animation) */}
      <div className="min-[520px]:hidden" aria-label="Technology skills - tap to view related projects">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          {featured.map((tech) => {
            const Icon = tech.icon
            return (
              <a
                key={`m-${tech.id}`}
                href={`/?skill=${tech.id}#projects`}
                className="flex min-h-[56px] items-center gap-3 rounded-2xl border bg-white/85 px-3 py-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                style={{ borderColor: tech.accentBorder }}
                aria-label={`${tech.name}: ${tech.projectCount} project${tech.projectCount === 1 ? '' : 's'}. View related projects.`}
              >
                <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl border bg-white" style={{ borderColor: tech.accentBorder }}>
                  <Icon className="h-7 w-7" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-ink-900">{tech.name}</span>
                  <span className="block text-[11px] font-medium" style={{ color: tech.accent }}>
                    {tech.projectCount} project{tech.projectCount === 1 ? '' : 's'}
                  </span>
                </span>
              </a>
            )
          })}
        </div>
      </div>
      </>
      )}

      {/* local keyframes (scoped by class usage) */}
      <style>{`
        @keyframes eco-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }
      `}</style>
    </div>
  )
}
