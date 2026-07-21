import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = text.split('')
  const total = chars.length

  return (
    <p ref={ref} className={className}>
      {chars.map((char, index) => {
        const start = index / total
        const end = (index + 1) / total

        return (
          <Char key={index} progress={scrollYProgress} range={[start, end]}>
            {char === ' ' ? '\u00A0' : char}
          </Char>
        )
      })}
    </p>
  )
}

function Char({
  children,
  progress,
  range,
}: {
  children: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])

  return (
    <span className="relative inline-block">
      <span className="invisible">{children}</span>
      <motion.span
        className="absolute left-0 top-0"
        style={{ opacity }}
      >
        {children}
      </motion.span>
    </span>
  )
}
