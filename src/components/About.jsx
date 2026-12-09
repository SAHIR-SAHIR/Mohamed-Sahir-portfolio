import { ArrowUpRight, Briefcase, Code2, Database, Eye, Layers } from 'lucide-react'
import { profile } from '../data/profile'
import { Reveal, Section, card, scrollToSection } from './ui'

const strengths = [
  {
    Icon: Code2,
    tag: 'Frontend & Backend',
    title: 'Full Stack Architecture',
    text: 'End-to-end engineering across responsive interfaces, business logic, and reliable service layers.',
  },
  {
    Icon: Database,
    tag: 'Data & Integration',
    title: 'APIs & Databases',
    text: 'Clean REST API design, third-party integrations, and structured relational database management.',
  },
  {
    Icon: Briefcase,
    tag: 'Operations',
    title: 'Business Applications',
    text: 'Practical software built for internal products and client workflows, including billing and portals.',
  },
  {
    Icon: Eye,
    tag: 'Applied AI',
    title: 'AI/ML & Computer Vision',
    text: 'Hands-on work in image processing, optical measurement, and automated video inspection.',
  },
]

const highlights = [
  { label: 'Core Focus', value: 'Scalable Web & Business Systems' },
  { label: 'Experience', value: '1+ Yr Full Stack · 4 Mo Internship' },
  { label: 'Location', value: profile.location || 'India' },
]

const About = () => (
  <Section
    id="about"
    eyebrow="About Me"
    title="Software built around real operations"
    intro="Full stack engineering focused on clarity, performance, and practical business outcomes."
    alt
  >
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <Reveal className="space-y-5">
        <div className={`${card} relative overflow-hidden p-6 sm:p-8`}>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--pf-accent)] via-[var(--pf-muted)] to-transparent"
          />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--pf-border)] bg-[var(--pf-bg)]/70 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--pf-accent)]">
            <Layers size={14} aria-hidden="true" />
            Engineering Profile
          </div>

          <p className="text-lg leading-relaxed text-[var(--pf-text)]/95">
            I am a Full Stack Software Developer building business applications across the full
            stack—from intuitive user interfaces to backend services and relational databases.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--pf-muted)]">
            My experience covers internal company products and client platforms, including billing
            and financial software, operational management portals, and industrial computer vision
            systems designed for real-world reliability.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection('experience')}
              className="pf-btn pf-btn-primary"
            >
              Experience <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="pf-btn pf-btn-secondary"
            >
              Explore Work
            </button>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className={`${card} p-6 sm:p-7`}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--pf-accent)]">
            At a Glance
          </p>
          <dl className="mt-5 divide-y divide-[var(--pf-border)]">
            {highlights.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--pf-muted)]">
                  {label}
                </dt>
                <dd className="text-sm font-bold text-[var(--pf-text)]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </div>

    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {strengths.map(({ Icon, tag, title, text }, i) => (
        <Reveal key={title} delay={i * 0.08} className="h-full">
          <div className={`${card} pf-card-hover group flex h-full flex-col p-5`}>
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--pf-border)] bg-[var(--pf-bg)]/80 text-[var(--pf-accent)] transition-transform duration-300 group-hover:scale-105">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="rounded-md border border-[var(--pf-border)] bg-[var(--pf-bg)]/60 px-2 py-0.5 text-[11px] font-semibold text-[var(--pf-muted)]">
                {tag}
              </span>
            </div>
            <h3 className="text-base font-bold text-[var(--pf-text)]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--pf-muted)]">{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
)

export default About