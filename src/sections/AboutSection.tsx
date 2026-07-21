import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import AnimatedText from '../components/AnimatedText'
import { CERTIFICATIONS, PROFILE } from '../data/portfolio'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10"
    >
      <div className="flex max-w-[640px] flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="display-heading section-title text-center font-black uppercase tracking-tight">
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <AnimatedText
            text={PROFILE.summary}
            className="text-center text-[length:var(--text-about)] font-medium leading-relaxed text-[var(--color-muted)]"
          />

          <ul className="flex flex-wrap justify-center gap-2">
            {CERTIFICATIONS.map((cert) => (
              <li
                key={cert}
                className="rounded-full border border-[var(--color-border-on-dark)] px-4 py-2 text-xs font-medium uppercase tracking-wide text-[var(--color-muted)] sm:text-sm"
              >
                {cert}
              </li>
            ))}
          </ul>

          <div id="contact" className="flex flex-col items-center gap-4">
            <ContactButton />
            <p className="text-center text-sm font-light uppercase tracking-wide text-[var(--color-muted-subtle)]">
              {PROFILE.location} · {PROFILE.phone}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
