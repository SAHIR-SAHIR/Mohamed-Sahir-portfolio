import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

export const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

export const Reveal = ({ children, delay = 0, x = 0, y = 24, className = '' }) => {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** 3D hover tilt with a moving mint highlight. Off for reduced-motion and touch. */
export const Tilt = ({ children, max = 5, className = '' }) => {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 170, damping: 18 })
  const sy = useSpring(py, { stiffness: 170, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max])
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max])
  const glow = useTransform([sx, sy], ([x, y]) =>
    `radial-gradient(520px circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(57,229,140,0.10), transparent 60%)`,
  )
  if (reduce) return <div className={className}>{children}</div>

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { px.set(0); py.set(0) }

  return (
    <div style={{ perspective: 1400 }} className={`group ${className}`}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY }}
        className="relative h-full will-change-transform"
      >
        {children}
        <motion.span
          aria-hidden="true"
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.div>
    </div>
  )
}

export const Section = ({ id, eyebrow, title, intro, alt = false, index, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={`relative z-10 scroll-mt-16 overflow-hidden py-20 sm:py-28 ${alt ? 'pf-band-alt' : 'pf-band'}`}
  >
    <div aria-hidden="true" className="pf-aura pointer-events-none absolute inset-0" />
    <div aria-hidden="true" className="pf-gridlines pointer-events-none absolute inset-0" />
    <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <Reveal className="mb-14 flex max-w-4xl flex-col gap-3">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--pf-accent)]">
          <span aria-hidden="true" className="h-px w-10 bg-[var(--pf-accent)]" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="text-3xl font-bold tracking-tight text-[var(--pf-text)] sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-1 max-w-2xl text-lg leading-relaxed text-[var(--pf-muted)]">{intro}</p>}
      </Reveal>
      {children}
    </div>
  </section>
)

export const Chip = ({ children }) => (
  <span className="rounded-md border border-[var(--pf-border)] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-[var(--pf-text)]">
    {children}
  </span>
)

export const card =
  'rounded-2xl border border-[var(--pf-border)] bg-[var(--pf-card)] shadow-[var(--pf-shadow)] backdrop-blur-sm'

export const primaryBtn =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--pf-cta)] px-6 py-3 text-sm font-bold text-[var(--pf-on-accent)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(57,229,140,0.35)]'

export const secondaryBtn =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--pf-text)]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[var(--pf-text)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--pf-accent)] hover:bg-[var(--pf-accent)]/10'