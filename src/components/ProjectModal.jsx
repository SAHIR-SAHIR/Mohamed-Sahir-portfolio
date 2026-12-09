import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { ArrowDown, CheckCircle2, X } from 'lucide-react'
import Flow from './Flow'
import { Chip } from './ui'

const Block = ({ title, children }) => (
  <section className="border-t border-[var(--pf-border)] pt-6">
    <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--pf-accent)]">
      {title}
    </h3>
    {children}
  </section>
)

const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previous = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onCloseRef.current()
      if (e.key !== 'Tab') return
      const focusable = dialogRef.current.querySelectorAll('button, a[href]')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.({ preventScroll: true })
    }
  }, [])

  const { images = [], technologies = [], architecture, workflow } = project

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="pf-root fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-t-2xl border border-[var(--pf-border)] bg-[var(--pf-bg-alt)] sm:rounded-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[var(--pf-border)] p-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--pf-accent)]">
              {project.type}
            </p>
            <h2 id="case-title" className="mt-1 text-xl font-extrabold text-[var(--pf-text)] sm:text-2xl">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close case study"
            className="cursor-pointer rounded-lg border border-[var(--pf-border)] p-2 text-[var(--pf-text)] transition-colors hover:border-[var(--pf-accent)] hover:text-[var(--pf-accent)]"
          >
            <X size={18} />
          </button>
        </header>

        <div className="space-y-6 overflow-y-auto overscroll-contain p-5 leading-relaxed text-[var(--pf-muted)] sm:p-8">
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--pf-accent)]">
              Project overview
            </h3>
            <p>{project.overview}</p>
          </div>
          <Block title="Business problem">
            <p>{project.problem}</p>
          </Block>
          <Block title="Solution developed">
            <p>{project.solution}</p>
          </Block>
          <Block title="Technical contributions">
            {project.contributionNote && (
              <p className="mb-4 text-sm">{project.contributionNote}</p>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              {project.contributions.map((c) => (
                <div key={c.title}>
                  <h4 className="mb-2 font-semibold text-[var(--pf-text)]">{c.title}</h4>
                  <ul className="list-disc space-y-1 pl-5 text-sm">
                    {c.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Block>
          <Block title="Key functionalities">
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--pf-text)]">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--pf-success)]"
                  />
                  {f}
                </li>
              ))}
            </ul>
          </Block>
          {technologies.length > 0 && (
            <Block title="Technology stack">
              <div className="flex flex-wrap gap-2">
                {technologies.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </Block>
          )}
          {(architecture || workflow) && (
            <Block title="Architecture & workflow">
              {architecture && (
                <ol className="mb-6">
                  {architecture.map((layer, i) => (
                    <li key={layer.title}>
                      <div className="rounded-xl border border-[var(--pf-border)] bg-[var(--pf-bg)] p-4">
                        <p className="font-bold text-[var(--pf-text)]">{layer.title}</p>
                        <p className="text-sm">{layer.text}</p>
                      </div>
                      {i < architecture.length - 1 && (
                        <ArrowDown
                          aria-hidden="true"
                          size={16}
                          className="mx-auto my-2 text-[var(--pf-accent)]"
                        />
                      )}
                    </li>
                  ))}
                </ol>
              )}
              {workflow && <Flow title={project.workflowTitle} steps={workflow} />}
            </Block>
          )}
          {images.length > 0 && (
            <Block title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full rounded-xl border border-[var(--pf-border)]"
                  />
                ))}
              </div>
            </Block>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

export default ProjectModal