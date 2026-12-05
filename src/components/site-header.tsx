"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { cn } from "cn"

import { SiteBanner } from "@/components/site-banner"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/flash-quote", label: "Flash Quote" },
  { href: "/contacto", label: "Contacto" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)
  const showBanner = pathname !== "/flash-quote"
  const [hideOffset, setHideOffset] = useState(showBanner ? -104 : -64)

  useEffect(() => {
    const syncOffset = () => {
      const compact = window.matchMedia("(max-width: 639px)").matches
      const nav = compact ? 56 : 64
      const banner = showBanner ? 40 : 0
      setHideOffset(-(nav + banner))
    }

    syncOffset()
    window.addEventListener("resize", syncOffset)
    return () => window.removeEventListener("resize", syncOffset)
  }, [showBanner])

  useEffect(() => {
    lastY.current = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      const delta = y - lastY.current
      setScrolled(y > 8)

      if (reduceMotion || y < 8) {
        setHidden(false)
      } else if (delta > 6) {
        setHidden(true)
      } else if (delta < -6) {
        setHidden(false)
      }

      lastY.current = y
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [reduceMotion])

  useEffect(() => {
    setHidden(false)
    setScrolled(window.scrollY > 8)
    lastY.current = window.scrollY
  }, [pathname])

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-40 border-b border-neutral-200 bg-white",
        scrolled && !hidden && "shadow-[0_8px_24px_-18px_rgba(185,28,28,0.45)]",
      )}
      initial={reduceMotion ? false : { y: hideOffset }}
      animate={{ y: hidden ? hideOffset : 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 380, damping: 34, mass: 0.7 }
      }
    >
      <SiteBanner />
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <motion.div
          className="min-w-0"
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 text-sm font-semibold tracking-tight text-neutral-950 sm:gap-2.5"
          >
            <span className="size-2 shrink-0 rounded-full bg-red-600" aria-hidden />
            <span className="truncate">
              <span className="sm:hidden">Lujav</span>
              <span className="hidden sm:inline">Transportes Lujav</span>
            </span>
          </Link>
        </motion.div>

        <nav
          className="hidden h-full items-center lg:flex"
          aria-label="Principal"
        >
          {links.map((link, index) => {
            const selected =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)

            return (
              <motion.div
                key={link.label}
                className="h-full"
                initial={reduceMotion ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: reduceMotion ? 0 : 0.08 + index * 0.05,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={link.href}
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-full items-center px-2.5 text-sm text-neutral-500 transition-colors hover:text-red-700 xl:px-3",
                    selected && "text-red-600",
                  )}
                >
                  {link.label}
                  {selected && (
                    <motion.span
                      layoutId="nav-selector"
                      className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-red-600"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 440, damping: 32 }
                      }
                    />
                  )}
                </Link>
              </motion.div>
            )
          })}
        </nav>

        <Sheet>
          <SheetTrigger
            className="lg:hidden"
            render={
              <Button
                variant="outline"
                size="icon-lg"
                className="size-10 shrink-0 border-neutral-200 sm:size-11"
                aria-label="Abrir menú"
              />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="inset-0 h-dvh w-full max-w-none gap-0 border-0 bg-white p-0 shadow-none data-[side=right]:w-full data-[side=right]:max-w-none"
          >
            <SheetTitle className="sr-only">Menú</SheetTitle>

            {showBanner && (
              <SheetClose
                nativeButton={false}
                render={
                  <Link
                    href="/flash-quote"
                    className="block bg-red-600 px-5 py-3 text-white"
                  />
                }
              >
                <p className="text-sm leading-5">
                  ¿Necesitas mover carga especial?
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2">
                  Cotizar ahora
                  <ArrowRight className="size-3.5" />
                </span>
              </SheetClose>
            )}

            <div className="relative flex min-h-0 flex-1 flex-col bg-white">
              <div className="flex justify-end px-4 pt-4">
                <SheetClose
                  render={
                    <button
                      type="button"
                      className="inline-flex size-11 items-center justify-center text-red-600"
                      aria-label="Cerrar menú"
                    />
                  }
                >
                  <X className="size-7 stroke-[1.5]" />
                </SheetClose>
              </div>

              <nav
                className="flex flex-1 flex-col items-center justify-center gap-8 px-6"
                aria-label="Móvil"
              >
                {links.map((link, index) => {
                  const selected =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href)

                  return (
                    <motion.div
                      key={link.label}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: reduceMotion ? 0 : 0.05 + index * 0.05,
                      }}
                    >
                      <SheetClose
                        nativeButton={false}
                        render={
                          <Link
                            href={link.href}
                            aria-current={selected ? "page" : undefined}
                            className={cn(
                              "font-display block text-center text-3xl font-normal tracking-tight text-neutral-950 transition-colors sm:text-4xl",
                              selected && "text-red-600",
                            )}
                          />
                        }
                      >
                        {link.label}
                      </SheetClose>
                    </motion.div>
                  )
                })}
              </nav>

              <div className="px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4">
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href="/contacto"
                      className="font-display flex h-12 w-full items-center justify-center rounded-full bg-red-600 text-sm font-normal tracking-wide text-white transition-colors hover:bg-red-700"
                    />
                  }
                >
                  Contáctanos
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  )
}
