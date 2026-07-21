import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'
import ProjectDetailPanel from '../components/ProjectDetailPanel'
import { PROJECTS } from '../data/portfolio'

function ProjectCard({
  project,
  index,
  totalCards,
}: {
  project: (typeof PROJECTS)[number]
  index: number
  totalCards: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  })

  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={containerRef} className="h-[85vh]">
      <motion.article
        className="project-card-sticky sticky rounded-[40px] border-2 border-[var(--color-border)] bg-[var(--color-paper)] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={{
          scale,
          top: `calc(var(--sticky-base) + ${index * 28}px)`,
          willChange: 'transform',
        }}
      >
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-end sm:gap-6">
            <span className="stat-numeral font-black leading-none text-[var(--color-muted)]">
              {project.number}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-muted-subtle)]">
                {project.category}
              </p>
              <h3 className="text-[length:var(--text-item-title)] font-medium uppercase text-[var(--color-muted)]">
                {project.name}
              </h3>
            </div>
          </div>
          <LiveProjectButton />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[40%_minmax(0,1fr)] sm:gap-4">
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
            <ProjectDetailPanel
              label="Objective"
              text={project.objective}
              className="min-h-[clamp(130px,16vw,230px)]"
            />
            <ProjectDetailPanel
              label="Implementation"
              text={project.implementation}
              className="min-h-[clamp(160px,22vw,340px)]"
            />
          </div>
          <ProjectDetailPanel
            label="Impact"
            text={project.impact}
            className="min-h-[200px] sm:min-h-full"
          />
        </div>
      </motion.article>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[var(--color-paper)] px-5 py-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2 className="display-heading section-title text-center font-black uppercase tracking-tight">
          Projects
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-6xl">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  )
}
