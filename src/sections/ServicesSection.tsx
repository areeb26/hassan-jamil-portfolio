import FadeIn from '../components/FadeIn'
import { SKILLS } from '../data/portfolio'

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-[var(--color-paper-2)] px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <h2 className="display-heading section-title mb-16 text-center font-black uppercase text-[var(--color-ink)] sm:mb-20 md:mb-28">
        Skills
      </h2>

      <ul className="mx-auto max-w-5xl">
        {SKILLS.map((skill, i) => (
          <FadeIn key={skill.number} delay={i * 0.1} as="li">
            <div className="flex flex-col gap-4 border-t border-[var(--color-border-subtle)] py-8 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:py-12">
              <span className="stat-numeral shrink-0 font-black text-[var(--color-ink)]">
                {skill.number}
              </span>
              <div className="min-w-0">
                <h3 className="mb-2 text-[length:var(--text-item-title)] font-medium uppercase text-[var(--color-ink)]">
                  {skill.name}
                </h3>
                <p className="max-w-2xl text-[length:var(--text-item-body)] font-light leading-relaxed text-[var(--color-ink)] opacity-60">
                  {skill.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
        <li className="border-t border-[var(--color-border-subtle)] py-0" aria-hidden />
      </ul>
    </section>
  )
}
