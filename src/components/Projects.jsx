import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data/projects'

const PREVIEW_THEMES = [
  {
    bg: 'from-[#FFEDD5] via-[#FED7AA] to-[#FDBA74]',
    accent: 'bg-[#EF4B23]',
    secondary: 'bg-[#F59E0B]',
    pill: 'bg-white/85 text-[#9A3412]',
  },
  {
    bg: 'from-[#E0E7FF] via-[#C7D2FE] to-[#A5B4FC]',
    accent: 'bg-[#4F46E5]',
    secondary: 'bg-[#0EA5E9]',
    pill: 'bg-white/85 text-[#312E81]',
  },
  {
    bg: 'from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7]',
    accent: 'bg-[#059669]',
    secondary: 'bg-[#06B6D4]',
    pill: 'bg-white/85 text-[#065F46]',
  },
  {
    bg: 'from-[#1E1B4B] via-[#312E81] to-[#4C1D95]',
    accent: 'bg-[#EC4899]',
    secondary: 'bg-[#8B5CF6]',
    pill: 'bg-white/15 text-white',
    dark: true,
  },
  {
    bg: 'from-[#FFE4E6] via-[#FECDD3] to-[#FDA4AF]',
    accent: 'bg-[#E11D48]',
    secondary: 'bg-[#F97316]',
    pill: 'bg-white/85 text-[#9F1239]',
  },
]

function ProjectVisualPreview({ project, index }) {
  const theme = PREVIEW_THEMES[index % PREVIEW_THEMES.length]

  return (
    <div
      className={`relative my-5 flex aspect-[16/9] max-h-[38svh] w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${theme.bg} p-6 sm:p-8`}
    >
      {/* Abstract colourful geometric layers */}
      <div
        aria-hidden="true"
        className={`absolute -top-10 -right-10 h-40 w-40 rounded-full ${theme.accent} opacity-25 blur-2xl`}
      />
      <div
        aria-hidden="true"
        className={`absolute -bottom-12 -left-10 h-44 w-44 rounded-full ${theme.secondary} opacity-25 blur-2xl`}
      />

      {/* Stylized UI mockup frame */}
      <div
        className={`relative z-10 flex h-full w-full max-w-lg flex-col justify-between rounded-xl border p-4 shadow-lg sm:p-5 ${
          theme.dark
            ? 'border-white/15 bg-white/10 text-white backdrop-blur-sm'
            : 'border-black/10 bg-white/85 text-zinc-900 backdrop-blur-sm'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={`h-2.5 w-2.5 rounded-full ${theme.accent}`} />
            <span className={`h-2.5 w-2.5 rounded-full ${theme.secondary}`} />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-400/50" />
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${theme.pill}`}
          >
            {project.category}
          </span>
        </div>

        <div className="my-auto flex items-center justify-center py-2">
          <span className="font-display text-center text-xl font-bold tracking-tight sm:text-2xl">
            {project.title}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                  theme.dark
                    ? 'bg-white/15 text-white/90'
                    : 'bg-zinc-900/5 text-zinc-700'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="font-display text-xs font-bold opacity-60">
            {project.index}
          </span>
        </div>
      </div>
    </div>
  )
}

function ProjectSlide({ project, index, total, scrollYProgress }) {
  const step = 1 / (total - 1)
  const center = index * step

  // Normalized local progress u in [-1, 1] around this project's focal point
  const u = useTransform(scrollYProgress, (p) => {
    const raw = (p - center) / step
    return Math.max(-1, Math.min(1, raw))
  })

  // Parabolic curved trajectory with subtle 3D perspective
  const x = useTransform(u, (v) => `${v * 68}vw`)
  const y = useTransform(u, (v) => v * v * 150)
  const rotate = useTransform(u, (v) => v * 14)
  const rotateY = useTransform(u, (v) => v * -10)
  const scale = useTransform(u, (v) => 1 - Math.abs(v) * 0.14)
  const opacity = useTransform(u, [-1, -0.78, 0, 0.78, 1], [0, 1, 1, 1, 0])
  const zIndex = useTransform(u, (v) => Math.round(30 - Math.abs(v) * 20))
  const pointerEvents = useTransform(u, (v) => (Math.abs(v) < 0.45 ? 'auto' : 'none'))

  const targetUrl = project.liveUrl || project.githubUrl

  return (
    <motion.article
      style={{ x, y, rotate, rotateY, scale, opacity, zIndex, pointerEvents }}
      className="absolute inset-0 m-auto flex h-fit w-full max-w-4xl flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[0_28px_65px_-15px_rgba(0,0,0,0.16)] will-change-transform sm:p-8"
    >
      {/* Top area: Index, Category, Primary Tech */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-bold text-[var(--accent)]">
            {project.index}
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            {project.category}
          </span>
        </div>

        <ul className="hidden flex-wrap gap-2 sm:flex">
          {project.techStack.slice(0, 3).map((tech) => (
            <li
              key={tech}
              className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Middle area: Colourful CSS visual preview */}
      <ProjectVisualPreview project={project} index={index} />

      {/* Bottom area: Title, Description, Links */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {targetUrl ? (
            <a
              href={targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display inline-flex items-center gap-1.5 border border-[var(--text-primary)] bg-[var(--text-primary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
            >
              <span>{project.liveUrl ? 'Live Demo' : 'GitHub'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
              {project.githubPlaceholder || 'Links Pending'}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative h-[380vh] border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] md:h-[420vh]"
    >
      <div className="sticky top-14 flex h-[calc(100svh-3.5rem)] flex-col justify-between overflow-hidden px-5 py-6 sm:px-8 sm:py-8">
        {/* Section Header */}
        <div className="mx-auto flex w-full max-w-6xl items-end justify-between border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
              02 / Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-1 text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Projects
            </h2>
          </div>

          <p className="font-display hidden text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)] sm:block">
            Scroll to explore ({PROJECTS.length} Projects)
          </p>
        </div>

        {/* Single-Project Center Stage with 3D Perspective */}
        <div
          style={{ perspective: '1200px' }}
          className="relative mx-auto my-4 w-full max-w-6xl flex-1"
        >
          {PROJECTS.map((project, index) => (
            <ProjectSlide
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Scroll Progress Bar */}
        <div className="mx-auto w-full max-w-6xl pt-2">
          <div className="h-[2px] w-full overflow-hidden bg-[var(--border-subtle)]">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[var(--accent)]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
