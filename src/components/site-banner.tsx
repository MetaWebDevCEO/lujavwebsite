"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export function SiteBanner() {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const visible = pathname !== "/flash-quote"

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="site-banner"
          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
          animate={{ height: 40, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
          className="overflow-hidden"
        >
          <Link
            href="/flash-quote"
            className="group flex h-10 w-full items-center justify-center gap-2 bg-red-600 px-3 text-center text-xs text-white transition-colors hover:bg-red-700 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <span className="min-w-0 truncate sm:hidden">
              Cotiza ahora con Flash Quote
            </span>
            <span className="hidden min-w-0 truncate sm:inline">
              Cotiza tu carga en minutos con Flash Quote
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-medium">
              <span className="hidden sm:inline">Ir ahora</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
