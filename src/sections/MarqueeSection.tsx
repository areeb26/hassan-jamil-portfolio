import { useRef, useEffect, useState } from 'react'
import TechTile from '../components/TechTile'
import {
  TECH_MARQUEE_ROW1,
  TECH_MARQUEE_ROW2,
  TECH_TILE_ASSETS,
} from '../data/portfolio'

function triple<T>(arr: T[]) {
  return [...arr, ...arr, ...arr]
}

function MarqueeRow({
  items,
  direction,
  offset,
}: {
  items: string[]
  direction: 'right' | 'left'
  offset: number
}) {
  const tripled = triple(items)
  const translateX =
    direction === 'right' ? offset - 200 : -(offset - 200)

  return (
    <div
      className="flex gap-3"
      style={{
        transform: `translateX(${translateX}px)`,
        willChange: 'transform',
      }}
    >
      {tripled.map((label, i) => {
        const asset = TECH_TILE_ASSETS[label] ?? { image: '/tech/network-routing.jpg' }
        return (
          <TechTile
            key={`${label}-${i}`}
            label={label}
            image={asset.image}
            logo={asset.logo}
          />
        )
      })}
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      const scrollOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(scrollOffset)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Technical skills marquee"
      className="overflow-x-clip bg-[var(--color-paper)] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow items={TECH_MARQUEE_ROW1} direction="right" offset={offset} />
        <MarqueeRow items={TECH_MARQUEE_ROW2} direction="left" offset={offset} />
      </div>
    </section>
  )
}
