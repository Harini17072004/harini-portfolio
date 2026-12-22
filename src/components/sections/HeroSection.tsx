import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { GitHubIcon, GitLabIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Container } from '../layout/Container'
import { profile } from '../../data/profile'
import { TechnologySphere } from '../hero/TechnologySphere'

const iconMap = { github: GitHubIcon, gitlab: GitLabIcon, linkedin: LinkedInIcon, email: Mail } as const

export function HeroSection() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, ease: 'easeOut' as const, delay },
        }

  return (
    <section className="relative overflow-hidden bg-gradient-hero" id="home" aria-label="Introduction">
      {/* Subtle gradient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-100/60 blur-3xl" />
        <div className="absolute top-32 -left-20 h-72 w-72 rounded-full bg-accent-100/60 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-40 w-[40rem] -translate-x-1/2 rounded-full bg-brand-50 blur-3xl" />
      </div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Content Column */}
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            Open to entry-level opportunities
          </motion.p>

          <motion.p {...fade(0.05)} className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-ink-500">
            Python • Full-Stack • AI/ML
          </motion.p>

          <motion.h1 {...fade(0.1)} className="mt-3 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl leading-[1.1]">
            Hi, I'm{' '}
            <span className="text-gradient-brand">
              {profile.name}
            </span>
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-5 max-w-2xl text-lg leading-8 text-ink-700 sm:text-xl">
            {profile.headline}
          </motion.p>

          <motion.p {...fade(0.22)} className="mt-4 max-w-2xl text-base leading-7 text-ink-600">
            {profile.summary}
          </motion.p>

          <motion.div {...fade(0.28)} className="mt-5 flex items-center gap-2 text-sm text-ink-500">
            <MapPin size={16} className="text-brand-600" aria-hidden="true" />
            <span>{profile.location}</span>
          </motion.div>

          <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              View Projects <ArrowRight size={16} aria-hidden="true" />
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-ink-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600 hover:shadow-lg backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  >
                    <Icon size={19} />
                  </a>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Interactive Technology Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="mx-auto w-full max-w-md"
        >
          <TechnologySphere size={320} />
        </motion.div>
      </Container>
    </section>
  )
}