import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { EducationSection } from '../components/sections/EducationSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import { ProjectsSection } from '../components/sections/ProjectsSection'
import { ExperienceSection } from '../components/sections/ExperienceSection'
import { ContributionsSection } from '../components/sections/ContributionsSection'
import { CertificationsSection } from '../components/sections/CertificationsSection'
import { ContactSection } from '../components/sections/ContactSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContributionsSection />
      <CertificationsSection />
      <ContactSection />
    </>
  )
}
