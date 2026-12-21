import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { GitHubIcon, GitLabIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Container } from '../layout/Container'
import { profile } from '../../data/profile'

const iconMap = { github: GitHubIcon, gitlab: GitLabIcon, linkedin: LinkedInIcon, email: Mail } as const

export function HeroSection() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, ease: 'easeOut' as const, delay },
        }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white" id="home" aria-label="Introduction">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-100/80 blur-3xl" />
        <div className="absolute top-32 -left-20 h-72 w-72 rounded-full bg-violet-100/80 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-40 w-[40rem] -translate-x-1/2 rounded-full bg-blue-50 blur-3xl" />
      </div>

      <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/90 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Open to entry-level opportunities
          </motion.p>

          <motion.p {...fade(0.05)} className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-ink-500">
            Python • Full-Stack • AI/ML
          </motion.p>

          <motion.h1 {...fade(0.1)} className="mt-3 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-brand-600 to-accent-600 bg-clip-text text-transparent">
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
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md"
            >
              View Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-ink-900 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-ink-600 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-600"
                  >
                    <Icon size={19} />
                  </a>
                )
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          {...(reduce ? {} : { initial: { opacity: 0, scale: 0.98 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.6, ease: 'easeOut', delay: 0.15 } })}
          className="mx-auto w-full max-w-md"
        >
          <div className="relative rounded-[2rem] border border-slate-200/80 bg-white p-3 shadow-2xl shadow-slate-200/60">
            <div className="absolute -inset-1 -z-10 rounded-[2.2rem] bg-gradient-to-br from-brand-200 via-white to-violet-200 blur-sm" aria-hidden="true" />
            <div className="overflow-hidden rounded-[1.4rem] bg-slate-100">
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                className="aspect-[4/4.5] w-full object-cover"
                width={640}
                height={720}
              />
            </div>
            <div className="mt-3 flex items-start justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-4">
              <div>
                <p className="text-sm font-semibold text-ink-900">{profile.name}</p>
                <p className="mt-0.5 text-xs text-ink-500">B.Tech CSE (Data Science) • CGPA 8.26</p>
                {profile.photo.note ? (
                  <p className="mt-2 text-[11px] leading-4 text-amber-700">{profile.photo.note}</p>
                ) : null}
              </div>
              <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                Portfolio
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
