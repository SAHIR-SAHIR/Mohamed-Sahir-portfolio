import { motion } from 'framer-motion'
import { experience, contributions } from '../data/experience'
import { Reveal, Section, card } from './ui'

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title="Professional journey"
    intro="An internship and one year of full stack software development."
  >
    <div className="relative pl-8">
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-[var(--pf-muted)]/50"
      />
      <ol className="space-y-6">
        {experience.map((role, i) => (
          <li key={role.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-7 h-[15px] w-[15px] rounded-full border-2 border-[var(--pf-accent)] bg-[var(--pf-bg)]"
            />
            <Reveal delay={i * 0.15} x={20} y={0}>
              <article className={`${card} p-6 transition-colors duration-300 hover:border-[var(--pf-accent)]/60`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-[var(--pf-text)]">{role.title}</h3>
                    <p className="font-semibold text-[var(--pf-accent)]">{role.company}</p>
                  </div>
                  <span className="rounded-full border border-[var(--pf-border)] px-3 py-1 text-sm text-[var(--pf-text)]">
                    {[role.duration, role.period].filter(Boolean).join(' · ')}
                  </span>
                </div>
                <p className="mt-3 text-[var(--pf-muted)]">{role.summary}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>

    <h3 className="mb-5 mt-14 text-xl font-bold text-[var(--pf-text)]">
      Engineering contributions at ROIFO
    </h3>
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {contributions.map((c, i) => (
        <li key={c.title}>
          <Reveal delay={(i % 4) * 0.08} className="h-full">
            <div className={`${card} h-full p-5 transition-colors duration-300 hover:border-[var(--pf-accent)]/60`}>
              <h4 className="font-semibold text-[var(--pf-text)]">{c.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--pf-muted)]">{c.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
)

export default Experience