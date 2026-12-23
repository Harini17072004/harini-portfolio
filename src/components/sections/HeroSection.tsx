import { ArrowRight, Download, Mail, MapPin, Briefcase, Code2, GitBranch, GraduationCap } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import { GitHubIcon, GitLabIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Container } from '../layout/Container'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { skills } from '../../data/skills'
import { education } from '../../data/education'
import { skillProjectRelations } from '../../lib/skillProjectMap'
import { TechnologyEcosystem } from '../hero/TechnologyEcosystem'

const iconMap = { github: GitHubIcon, gitlab: GitLabIcon, linkedin: LinkedInIcon, email: Mail } as const

function useCountUp(target: number, duration = 1200, enabled = true) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)
  const ran = useRef(false)

  useEffect(() => {
    if (!enabled) return
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || ran.current) return
      ran.current = true
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3)
        setValue(t >= 1 ? target : Math.round(eased * target))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      obs.disconnect()
    }, { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [target, duration, enabled])

  return { value: enabled ? value : target, ref }
}

type StatProps = {
  icon: ComponentType<{ size?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
  value: number
  suffix?: string
  decimals?: number
  label: string
  reduce: boolean
}

function StatCard({ icon: Icon, value, suffix = '', decimals = 0, label, reduce }: StatProps) {
  // For decimals (CGPA), animate integer portion scaled or just show final.
  const isDecimal = decimals > 0
  const targetInt = isDecimal ? Math.round(value * Math.pow(10, decimals)) : value
  const { value: animatedInt, ref } = useCountUp(targetInt, 1200, !reduce)
  const display = isDecimal
    ? (animatedInt / Math.pow(10, decimals)).toFixed(decimals)
    : String(animatedInt)
  const finalText = isDecimal ? value.toFixed(decimals) : String(value)

  return (
    <div ref={ref} className="group rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-gradient-brand sm:text-[2rem]">
            <span aria-hidden="true">{display}{suffix}</span>
            <span className="sr-only">{finalText}{suffix}</span>
          </p>
          <p className="mt-1.5 text-sm font-medium text-ink-600">{label}</p>
        </div>
        <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-100">
          <Icon size={20} aria-hidden={true} />
        </span>
      </div>
    </div>
  )
}

export function HeroSection() {
  const reduce = useReducedMotion() ?? false
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: 'easeOut' as const, delay },
        }

  const projectCount = projects.length
  const skillCount = skills.length
  const connectionCount = skillProjectRelations.length
  // CGPA from verified education data (B.Tech entry)
  const btech = education.find((e) => e.degree.toLowerCase().includes('b.tech'))
  const cgpa = btech?.cgpa ? Number(btech.cgpa) : 8.26

  return (
    <section className="relative overflow-hidden bg-gradient-hero" id="home" aria-label="Introduction">
      {/* Subtle radial lighting / soft background (no grid) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 right-[-6rem] h-96 w-96 rounded-full bg-brand-100/70 blur-3xl" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-accent-100/70 blur-3xl" />
        <div className="absolute bottom-[-4rem] left-1/2 h-56 w-[44rem] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-200/60 to-transparent" />
      </div>

      <Container className="relative py-16 md:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16">
          {/* Content Column */}
          <div className="max-w-2xl">
            <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/85 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Open to entry-level opportunities
            </motion.p>

            <motion.p {...fade(0.05)} className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-brand-700/80 sm:text-sm">
              Python &bull; Full-Stack &bull; AI/ML
            </motion.p>

            <motion.p {...fade(0.1)} className="mt-4 text-lg font-medium text-ink-600 sm:text-xl">
              Hi, I&apos;m
            </motion.p>

            <motion.h1 {...fade(0.14)} className="mt-1 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              <span className="text-gradient-brand">{profile.name}</span>
            </motion.h1>

            <motion.div {...fade(0.2)} className="mt-5 space-y-1.5">
              <p className="text-xl font-semibold tracking-tight text-ink-800 sm:text-2xl">
                Python &amp; Full-Stack Developer
              </p>
              <p className="text-lg font-medium text-ink-600 sm:text-xl">
                AI/ML Enthusiast
              </p>
            </motion.div>

            <motion.p {...fade(0.26)} className="mt-5 max-w-2xl text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
              {profile.summary}
            </motion.p>

            <motion.div {...fade(0.3)} className="mt-5 flex items-center gap-2 text-sm text-ink-500">
              <MapPin size={16} className="text-brand-600" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.div>

            <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Explore Projects <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
            </motion.div>

            <motion.div {...fade(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-sm text-ink-500">Find me on</span>
              <div className="flex items-center gap-2">
                {profile.socials.map((social) => {
                  const Icon = iconMap[social.kind]
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                      aria-label={social.label}
                      title={social.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-ink-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 hover:shadow-md backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                      <Icon size={19} />
                    </a>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Interactive Technology Ecosystem */}
          <motion.div {...(reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease: 'easeOut' as const, delay: 0.2 } })} className="min-w-0">
            <TechnologyEcosystem />
          </motion.div>
        </div>

        {/* Developer statistics */}
        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: 'easeOut' as const, delay: 0.45 } })}
          className="mt-12 border-t border-slate-200/70 pt-10 sm:mt-14"
          aria-label="Developer statistics"
        >
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard icon={Briefcase} value={projectCount} label="Projects" reduce={reduce} />
            <StatCard icon={Code2} value={skillCount} label="Technical Skills" reduce={reduce} />
            <StatCard icon={GitBranch} value={connectionCount} label="Skill-Project Connections" reduce={reduce} />
            <StatCard icon={GraduationCap} value={cgpa} decimals={2} label="Academic CGPA" reduce={reduce} />
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
