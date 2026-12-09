import { motion } from 'framer-motion'
import { Database, Eye, Layout, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'
import { Reveal, Section, card, Chip } from './ui'

const icons = {
  layout: Layout,
  server: Server,
  database: Database,
  eye: Eye,
  tool: Wrench,
}

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Technical Skills"
    title="The toolkit"
    intro="Technologies grouped by where they sit in a system."
    alt
  >
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
      {skillGroups.map((group, i) => {
        const Icon = icons[group.icon]
        return (
          <Reveal
            key={group.id}
            delay={(i % 3) * 0.1}
            className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
          >
            <div className={`${card} group relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--pf-accent)]/60`}>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[var(--pf-accent)] transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--pf-accent)]/12">
                  <Icon size={18} className="shrink-0 text-[var(--pf-accent)]" />
                </span>
                <h3 className="font-bold text-[var(--pf-text)]">{group.title}</h3>
              </div>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.05 } } }}
                className="flex flex-wrap gap-2"
              >
                {group.skills.map((s) => (
                  <motion.li
                    key={s}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0 },
                    }}
                  >
                    <Chip>{s}</Chip>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </Reveal>
        )
      })}
    </div>
  </Section>
)

export default Skills