export type SocialLink = {
  label: string
  href: string
  kind: 'github' | 'gitlab' | 'linkedin' | 'email'
}

export type Profile = {
  name: string
  headline: string
  location: string
  summary: string
  about: string[]
  email: string
  photo: {
    src: string
    alt: string
    note?: string
  }
  resumeUrl: string
  socials: SocialLink[]
}

export type EducationItem = {
  degree: string
  field: string
  institution: string
  location: string
  cgpa: string
  period: string
  note?: string
}

export const skillIds = [
  'python',
  'sql',
  'html',
  'css',
  'react',
  'fastapi',
  'rest-apis',
  'mysql',
  'numpy',
  'pandas',
  'matplotlib',
  'machine-learning-fundamentals',
  'deep-learning-fundamentals',
  'generative-ai-fundamentals',
  'git',
  'github',
  'excel',
  'power-bi',
] as const

export type SkillId = (typeof skillIds)[number]

export type SkillCategory =
  | 'Languages'
  | 'Web Development'
  | 'Backend & APIs'
  | 'Databases'
  | 'Data & Machine Learning'
  | 'AI & Tools'

export type SkillKind = 'technology' | 'concept' | 'tool' | 'platform'

export type Skill = {
  id: SkillId
  name: string
  category: SkillCategory
  kind: SkillKind
  aliases?: readonly string[]
}

export type SkillGroup = {
  category: SkillCategory
  items: readonly Skill[]
}

export type ProjectLink = {
  label: string
  href: string
  kind: 'github' | 'gitlab' | 'demo' | 'doc'
}

export type ProjectGroup =
  | 'Personal Project'
  | 'Internship Project'
  | 'Open Source Contribution'
  | 'Hackathon Project'
  | 'Machine Learning Project'
  | 'Full Stack Project'

export type ProjectScreenshot = {
  src: string
  alt: string
  caption?: string
}

export type Project = {
  slug: string
  title: string
  tagline: string
  description: string
  category: 'Full-Stack' | 'AI/ML' | 'Android' | 'Backend' | 'Open Source'
  groups: ProjectGroup[]
  featured: boolean
  tech: string[]
  highlights: string[]
  problemStatement?: string
  objective?: string
  features?: string[]
  architecture?: string[]
  role: string
  links: ProjectLink[]
  image?: {
    src: string
    alt: string
  }
  screenshots?: ProjectScreenshot[]
  statusNote?: string
}

export type ExperienceItem = {
  title: string
  organization: string
  type: 'Internship' | 'Training'
  period: string
  description: string
  responsibilities: string[]
  technologies: string[]
  skillsGained: string[]
  evidence?: string
  highlights: string[]
}

export type ContributionItem = {
  title: string
  context: string
  description: string
  evidence?: string
  evidencePoints?: string[]
  link?: string
  status: 'verified' | 'needs-verification'
}

export type CertificateLink = {
  label: string
  href: string
  alt: string
}

export type CertificationItem = {
  title: string
  issuer: string
  period: string
  note?: string
  certificates?: CertificateLink[]
}
