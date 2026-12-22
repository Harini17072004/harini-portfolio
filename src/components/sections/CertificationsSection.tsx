import { Award, ExternalLink } from 'lucide-react'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Stagger, StaggerItem } from '../../motion'
import { certifications } from '../../data/certifications'

export function CertificationsSection() {
  return (
    <section id="certifications" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <Reveal variant="fadeSlideUp">
          <SectionHeading
            eyebrow="Certifications"
            title="Certifications & achievements"
            description="Selected certifications and training programs with available certificate documents."
          />
        </Reveal>

        <Reveal variant="fadeSlideUp" delay={0.1}>
          <Stagger each={0.08}>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {certifications.map((cert) => (
                <StaggerItem key={cert.title} variant="default">
                  <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-100 to-accent-100 text-brand-600 ring-1 ring-brand-100 group-hover:scale-105 transition-transform duration-300">
                      <Award size={20} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold leading-6 text-ink-900">{cert.title}</h3>
                    <p className="mt-2 text-sm font-medium text-brand-700">{cert.issuer}</p>
                    <p className="mt-2 text-sm text-ink-500">{cert.period}</p>

                    {cert.certificates?.length ? (
                      <div className="mt-5 space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Certificates</p>
                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                          {cert.certificates.map((certificate) => (
                            <a
                              key={certificate.href}
                              href={certificate.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              aria-label={`${certificate.label} for ${cert.title} at ${cert.issuer}`}
                              title={certificate.alt}
                              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-brand-700 shadow-sm transition-all duration-200 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
                            >
                              <span>{certificate.label}</span>
                              <ExternalLink size={15} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                        <p className="text-xs leading-5 text-ink-500">Opens certificate image in a new tab.</p>
                      </div>
                    ) : null}

                    {cert.note ? (
                      <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800 ring-1 ring-amber-100">
                        {cert.note}
                      </p>
                    ) : null}
                  </article>
                </StaggerItem>
              ))}
            </div>
          </Stagger>
        </Reveal>
      </Container>
    </section>
  )
}