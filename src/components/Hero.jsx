import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { primaryBtn, secondaryBtn, scrollToSection } from './ui'
import { primarySocials, externalLinkProps } from './social'
import Scene3D from './Scene3D'

const layers = [
  ['Interface', 'React · Next.js · TypeScript'],
  ['Services', 'FastAPI · Python · PHP · Node.js'],
  ['Data', 'PostgreSQL · MySQL · SQLite'],
  ['Vision', 'OpenCV · PyTorch · ONNX Runtime'],
]

const HEADLINE = ['Building', 'Digital', 'Experiences', 'That', 'Make', 'an', 'Impact.']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}
const word = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }

const Hero = () => {
  const reduce = useReducedMotion()

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen flex-col justify-between overflow-hidden pb-10 pt-32 text-(--pf-text)"
    >
      <div aria-hidden="true" className="pf-hero-scrim pointer-events-none absolute inset-0 z-2" />
      <Scene3D className="z-3" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <motion.div
          initial={reduce ? false : 'hidden'}
          animate={reduce ? false : 'show'}
          variants={container}
          className="pf-hero-legible min-w-0"
        >
          <motion.p variants={item} className="text-sm font-semibold uppercase tracking-[0.28em] text-(--pf-accent)">
            Hello, I&apos;m
          </motion.p>
          <motion.p variants={item} className="mt-1 font-(family-name:--pf-font-display) text-2xl font-semibold sm:text-3xl">
            {profile.name}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-(family-name:--pf-font-display) text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="pf-gradient-text">Full Stack</span>
            <br />
            Developer
          </motion.h1>

          <p className="mt-6 max-w-xl text-xl font-medium leading-snug sm:text-2xl" aria-label="Building Digital Experiences That Make an Impact.">
            {HEADLINE.map((w, i) => (
              <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span variants={word} className="mr-[0.28em] inline-block">{w}</motion.span>
              </span>
            ))}
          </p>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-(--pf-muted) sm:text-lg">
            Full Stack Software Developer with 1+ year of professional experience building scalable web
            applications, business management systems, and computer vision solutions.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button onClick={() => scrollToSection('projects')} className={primaryBtn}>
              Explore My Work <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollToSection('contact')} className={secondaryBtn}>
              <Mail size={16} /> Let&apos;s Connect
            </button>
            {profile.resume && (
              <a
                href={profile.resume}
                download="Mohamed-Sahir-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-(--pf-accent) transition-opacity hover:opacity-80"
              >
                <Download size={16} /> Resume
              </a>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-2">
            {primarySocials.map(({ id, label, href, Icon, external }) => (
              <a
                key={id}
                href={href}
                {...externalLinkProps(external)}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-(--pf-border) bg-black/30 text-(--pf-text) backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-(--pf-accent) hover:text-(--pf-accent)"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Left open on desktop so the face in the video stays unobstructed */}
        <div className="hidden min-h-80 lg:block" aria-hidden="true" />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={reduce ? false : { opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="relative z-10 mx-auto mt-12 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <dl className="grid grid-cols-2 gap-y-5 border-t border-(--pf-border) pt-6 lg:grid-cols-4">
          {layers.map(([name, stack]) => (
            <div key={name} className="pr-4">
              <dt className="text-xs font-semibold uppercase tracking-widest text-(--pf-accent)">{name}</dt>
              <dd className="mt-1 text-sm text-(--pf-text)/85">{stack}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}

export default Hero