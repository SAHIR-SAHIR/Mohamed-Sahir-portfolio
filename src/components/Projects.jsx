import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { projects } from '../data/projects'
import ProjectModal from './ProjectModal'
import Flow from './Flow'
import { Reveal, Section, Tilt, card, Chip } from './ui'
import { externalLinkProps } from './social'

// Link fields are read only if they already exist on a project; nothing is invented.
const liveUrl = (p) => p.liveUrl || p.live || p.demo || p.demoUrl || p.url
const repoUrl = (p) => p.github || p.githubUrl || p.repo || p.repoUrl

const ProjectCard = ({ project, onOpen, flip }) => {
  const { featured, images = [], technologies = [] } = project
  const live = liveUrl(project)
  const repo = repoUrl(project)

  return (
    <article
      className={`${card} group flex h-full flex-col overflow-hidden transition duration-300 hover:border-[var(--pf-accent)]/50 ${
        images[0] ? `lg:flex-row ${flip ? 'lg:flex-row-reverse' : ''}` : ''
      }`}
    >
      {images[0] && (
        <div className="relative overflow-hidden lg:w-[46%] lg:shrink-0">
          <img
            src={images[0].src}
            alt={images[0].alt}
            loading="lazy"
            className="aspect-video h-full w-full object-cover transition duration-700 group-hover:scale-105 lg:aspect-auto lg:min-h-[320px]"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--pf-bg)]/60 via-transparent to-transparent" />
        </div>
      )}

      <div className={`flex min-w-0 flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:p-10' : ''}`}>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--pf-accent)]">
          {featured ? 'Featured engineering project' : `Project ${project.number}`} · {project.type}
        </p>
        <h3 className={`font-bold text-[var(--pf-text)] ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}>
          {project.title}
        </h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-[var(--pf-muted)]">{project.summary}</p>

        {featured ? (
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {project.contributions.map((c) => (
              <div key={c.title} className="rounded-xl border border-[var(--pf-border)] bg-black/25 p-4">
                <h4 className="mb-3 text-sm font-bold text-[var(--pf-accent)]">{c.title}</h4>
                <ul className="space-y-1.5 text-sm text-[var(--pf-muted)]">
                  {c.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.features.slice(0, 4).map((f) => (
              <li key={f}>
                <Chip>{f}</Chip>
              </li>
            ))}
          </ul>
        )}

        {featured && project.workflow && (
          <div className="mt-7">
            <Flow title={project.workflowTitle} steps={project.workflow} />
          </div>
        )}
        {technologies.length > 0 && (
          <p className="mt-5 text-sm leading-relaxed text-[var(--pf-muted)]">{technologies.join(' · ')}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          <button
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[var(--pf-accent)] transition-colors hover:text-[var(--pf-text)]"
          >
            View case study <span className="sr-only">for {project.title}</span>{' '}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>
          {live && (
            <a href={live} {...externalLinkProps(true)} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--pf-muted)] hover:text-[var(--pf-text)]">
              Live demo <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {repo && (
            <a href={repo} {...externalLinkProps(true)} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--pf-muted)] hover:text-[var(--pf-text)]">
              <FaGithub size={14} aria-hidden="true" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

const Projects = () => {
  const [selected, setSelected] = useState(null)
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Real systems, real workflows"
      intro="Internal products, client platforms and industrial computer vision. Open any project for its case study."
    >
      <div className="flex flex-col gap-8">
        {projects.map((p, i) => (
          <Reveal key={p.id} className="min-w-0">
            <Tilt>
              <ProjectCard project={p} onOpen={setSelected} flip={i % 2 === 1} />
            </Tilt>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </Section>
  )
}

export default Projects