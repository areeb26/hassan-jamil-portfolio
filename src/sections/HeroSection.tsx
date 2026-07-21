import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import ContactButton from '../components/ContactButton'
import { PROFILE } from '../data/portfolio'

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-4.5rem)] flex-col overflow-x-clip bg-[var(--color-paper)] sm:min-h-[calc(100vh-5rem)]">
      <div className="relative flex flex-1 flex-col overflow-x-clip pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.15} y={40} className="relative z-30 w-full overflow-hidden px-6 md:px-10">
          <h1 className="display-heading hero-title mt-6 w-full font-black uppercase tracking-tight sm:mt-4 md:-mt-5">
            Hi, i&apos;m {PROFILE.firstName}
          </h1>
        </FadeIn>

        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform var(--dur-normal) var(--ease-out)"
          inactiveTransition="transform var(--dur-slow) var(--ease-in-out)"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:translate-y-0 sm:w-[360px] md:w-[440px] lg:w-[520px]"
        >
          <FadeIn delay={0.6} y={30} className="pointer-events-auto">
            <img
              src={PROFILE.portrait3d}
              alt={`${PROFILE.name}, ${PROFILE.title}`}
              className="h-auto w-full object-contain"
              width={520}
              height={650}
              draggable={false}
            />
          </FadeIn>
        </Magnet>

        <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 md:px-10">
          <FadeIn delay={0.35} y={20} className="min-w-0 max-w-[280px]">
            <p className="text-[length:var(--text-lede)] font-light uppercase leading-snug tracking-wide text-[var(--color-muted)]">
              {PROFILE.tagline}
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20} className="shrink-0">
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
