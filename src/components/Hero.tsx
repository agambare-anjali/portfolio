import { motion } from 'framer-motion'
import { profile, stats, tickerItems } from '../data/portfolio'
import './Hero.css'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const floaters = [
  { label: 'React', className: 'float float--1' },
  { label: 'TypeScript', className: 'float float--2' },
  { label: 'Next.js', className: 'float float--3' },
  { label: 'Jenkins', className: 'float float--4' },
  { label: 'Azure', className: 'float float--5' },
]

export function Hero() {
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--a" />
        <span className="hero__orb hero__orb--b" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__copy"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="hero__status" variants={item}>
            <span className="hero__dot" aria-hidden="true" />
            {profile.location}
          </motion.span>

          <motion.h1 variants={item}>
            Hi, I'm <span className="hero__name">{profile.name}</span>
          </motion.h1>

          <motion.p className="hero__role" variants={item}>
            {profile.role} <span className="hero__sep">/</span> {profile.domains}
          </motion.p>

          <motion.p className="hero__intro" variants={item}>
            {profile.intro}
          </motion.p>

          <motion.div className="hero__cta" variants={item}>
            <button type="button" className="btn btn-primary" onClick={scrollToWork}>
              View my work
              <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </motion.div>

          <motion.dl className="hero__stats" variants={item}>
            {stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="hero__visual" aria-hidden="true">
          <motion.div
            className="hero__monogram"
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{profile.initials}</span>
          </motion.div>

          {floaters.map((floater, index) => (
            <motion.span
              key={floater.label}
              className={floater.className}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.45 + index * 0.1 }}
            >
              {floater.label}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="hero__ticker" aria-hidden="true">
        <div className="hero__tickerTrack">
          {[...tickerItems, ...tickerItems].map((tech, index) => (
            <span key={`${tech}-${index}`}>
              {tech}
              <i aria-hidden="true">◆</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
