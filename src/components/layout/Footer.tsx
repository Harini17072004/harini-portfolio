import { Mail, ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { GitHubIcon, GitLabIcon, LinkedInIcon } from '../ui/BrandIcons'
import { profile } from '../../data/profile'

const iconMap = { github: GitHubIcon, gitlab: GitLabIcon, linkedin: LinkedInIcon, email: Mail } as const
const year = new Date().getFullYear()

export function Footer() {
  const location = useLocation()
  const onHome = location.pathname === '/'
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div>
          <p className="text-lg font-semibold text-ink-900">{profile.name}</p>
          <p className="mt-1 text-sm text-ink-600">{profile.headline}</p>
          <p className="mt-1 text-sm text-ink-500">{profile.location}</p>
          <p className="mt-4 text-xs text-ink-500">© {year} {profile.name}. Built with React, TypeScript & Tailwind CSS.</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex items-center gap-3">
            {profile.socials.map((social) => {
              const Icon = iconMap[social.kind]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-ink-600 transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:text-brand-600"
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
          <a href={onHome ? '#home' : '/#home'} className="inline-flex items-center gap-2 text-sm font-medium text-ink-500 hover:text-brand-600">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
