import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Share2, X } from 'lucide-react'
import { FaWhatsapp, FaLinkedin } from 'react-icons/fa'
import { socialChannels, externalLinkProps, brandColors } from './social'
import { whatsappFloatingLink, profile } from '../data/profile'

const FloatingSocial = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [waHover, setWaHover] = useState(false)
  const [liHover, setLiHover] = useState(false)
  const wrapperRef = useRef(null)
  const menuId = useId()

  // Close the secondary menu on outside click and Escape
  useEffect(() => {
    if (!menuOpen) return
    const onClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  // Exclude WhatsApp and LinkedIn so we don't duplicate them in the menu
  const otherChannels = socialChannels.filter((c) => !['whatsapp', 'linkedin'].includes(c.id))

  return (
    <div
      ref={wrapperRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {/* Secondary social menu (WhatsApp and LinkedIn stay as primary FABs) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            id={menuId}
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label="Other contact channels"
            className="flex flex-col gap-2 rounded-2xl border border-(--pf-border) bg-(--pf-bg-alt) p-2 shadow-2xl shadow-black/40 backdrop-blur"
          >
            {otherChannels.map(({ id, label, href, Icon, color, external }, i) => (
              <motion.li
                key={id}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <a
                  href={href}
                  {...externalLinkProps(external)}
                  aria-label={label}
                  className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-(--pf-text) transition hover:bg-(--pf-bg)"
                >
                  <span
                    className="grid h-8 w-8 place-items-center rounded-lg transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${color}22`, color }}
                  >
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="pr-1">{label}</span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Floating buttons row */}
      <div className="flex items-center gap-3">
        {/* Secondary menu toggle */}
        <motion.button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? 'Close contact menu' : 'Open contact menu'}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="grid h-12 w-12 place-items-center rounded-full border border-(--pf-border) bg-(--pf-bg-alt) text-(--pf-text) shadow-lg shadow-black/30 transition hover:border-(--pf-accent) hover:text-(--pf-accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pf-accent)"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Share2 size={20} aria-hidden="true" />}
        </motion.button>

        {/* PRIMARY LINKEDIN FAB */}
        <div
          className="relative"
          onMouseEnter={() => setLiHover(true)}
          onMouseLeave={() => setLiHover(false)}
          onFocus={() => setLiHover(true)}
          onBlur={() => setLiHover(false)}
        >
          <AnimatePresence>
            {liHover && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.95 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                role="tooltip"
                className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-(--pf-border) bg-(--pf-bg-alt) px-3 py-2 text-sm font-semibold text-(--pf-text) shadow-2xl shadow-black/40"
              >
                Connect on LinkedIn
              </motion.span>
            )}
          </AnimatePresence>

          <motion.a
            href={profile.linkedin}
            {...externalLinkProps(true)}
            aria-label="Connect with Mohamed Sahir on LinkedIn"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pf-accent)"
            style={{ backgroundColor: brandColors.linkedin }}
          >
            <FaLinkedin size={26} aria-hidden="true" />
          </motion.a>
        </div>

        {/* PRIMARY WHATSAPP FAB */}
        <div
          className="relative"
          onMouseEnter={() => setWaHover(true)}
          onMouseLeave={() => setWaHover(false)}
          onFocus={() => setWaHover(true)}
          onBlur={() => setWaHover(false)}
        >
          {/* Tooltip */}
          <AnimatePresence>
            {waHover && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.95 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                role="tooltip"
                className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg border border-(--pf-border) bg-(--pf-bg-alt) px-3 py-2 text-sm font-semibold text-(--pf-text) shadow-2xl shadow-black/40"
              >
                Chat with me on WhatsApp
              </motion.span>
            )}
          </AnimatePresence>

          <motion.a
            href={whatsappFloatingLink}
            {...externalLinkProps(true)}
            aria-label="Chat with Mohamed Sahir on WhatsApp"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="pf-wa-pulse grid h-14 w-14 place-items-center rounded-full text-white shadow-lg transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pf-accent)"
            style={{ backgroundColor: brandColors.whatsapp }}
          >
            <FaWhatsapp size={26} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </div>
  )
}

export default FloatingSocial