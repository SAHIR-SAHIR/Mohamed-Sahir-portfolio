import { navLinks, profile } from '../data/profile'
import { scrollToSection } from './ui'
import { socialChannels, externalLinkProps } from './social'

const links = socialChannels.filter((c) =>
  ['whatsapp', 'instagram', 'linkedin', 'email', 'github'].includes(c.id),
)

const Footer = () => (
  <footer className="pf-band-alt relative z-10 border-t border-[var(--pf-border)]">
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="text-lg font-extrabold text-[var(--pf-text)]">{profile.name}</p>
          <p className="text-sm text-[var(--pf-muted)]">{profile.role}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className="cursor-pointer text-sm text-[var(--pf-muted)] transition-colors hover:text-[var(--pf-accent)]"
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="flex gap-3">
          {links.map(({ id, Icon, label, href, color, external }) => (
            <a
              key={id}
              href={href}
              aria-label={label}
              {...externalLinkProps(external)}
              className="rounded-lg border border-[var(--pf-border)] p-2.5 text-[var(--pf-muted)] transition hover:-translate-y-0.5"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = color
                e.currentTarget.style.color = color
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--pf-border)'
                e.currentTarget.style.color = 'var(--pf-muted)'
              }}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-[var(--pf-border)] pt-6 text-sm text-[var(--pf-muted)]">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </div>
  </footer>
)

export default Footer