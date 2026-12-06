"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

type Direction = "down" | "up"

let direction: Direction = "down"
let lastY = 0
let bound = false
const listeners = new Set<(next: Direction) => void>()

function bindScroll() {
  if (bound || typeof window === "undefined") return
  bound = true
  lastY = window.scrollY
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY
      const next: Direction = y > lastY ? "down" : y < lastY ? "up" : direction
      lastY = y
      if (next === direction) return
      direction = next
      listeners.forEach((listener) => listener(next))
    },
    { passive: true },
  )
}

function useScrollDirection() {
  const [value, setValue] = useState<Direction>(direction)

  useEffect(() => {
    bindScroll()
    const listener = (next: Direction) => setValue(next)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])

  return value
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()
  const scrollDirection = useScrollDirection()
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.22, rootMargin: "0px 0px -10% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  const offset = scrollDirection === "down" ? 36 : -36

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: offset }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: visible ? delay : 0,
      }}
    >
      {children}
    </motion.div>
  )
}
