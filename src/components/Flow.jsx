import { ChevronRight } from 'lucide-react'

const Flow = ({ title, steps }) => (
  <div>
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--pf-muted)]">
      {title}
    </p>
    <ul className="flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center gap-2">
          <span className="rounded-lg border border-[var(--pf-border)] bg-[var(--pf-bg)] px-3 py-2 text-sm font-medium text-[var(--pf-text)]">
            {step}
          </span>
          {i < steps.length - 1 && (
            <ChevronRight aria-hidden="true" size={14} className="text-[var(--pf-accent)]" />
          )}
        </li>
      ))}
    </ul>
  </div>
)

export default Flow