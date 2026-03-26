'use client'

import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, animate } from 'motion/react'

interface CountUpProps {
  target: number
  suffix?: string
  className?: string
}

export function CountUp({ target, suffix = '+', className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const isInView = useInView(ref, { margin: '-80px', amount: 0.5 })

  useEffect(() => {
    if (isInView) {
      animate(motionValue, target, { duration: 2.5, ease: 'easeOut' })
    } else {
      animate(motionValue, 0, { duration: 0.5 })
    }
  }, [isInView, motionValue, target])

  useEffect(() => {
    const unsubscribe = motionValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${Math.round(latest)}${suffix}`
      }
    })
    return unsubscribe
  }, [motionValue, suffix])

  return <span ref={ref} className={className}>{`0${suffix}`}</span>
}
