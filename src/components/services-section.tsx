"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import { ScrollReveal } from "@/components/scroll-reveal"
import { buttonVariants } from "@/components/ui/button"

type Service = {
  title: string
  description: string
  image?: string
  imageAlt?: string
  imagePosition?: string
}

const services: Service[] = [
  {
    title: "Carga sobredimensionada",
    description:
      "Traslado de piezas que superan medida o peso estándar, con ruta planeada.",
    image: "/sobredimensioda.jpeg",
    imageAlt:
      "Tractocamión de Transportes Lujav trasladando una pieza sobredimensionada",
  },
  {
    title: "Equipo industrial y maquinaria",
    description:
      "Planta, equipos y maquinaria pesada, del origen al sitio de obra.",
    image: "/dimensionada.jpg",
    imageAlt:
      "Tractocamión de Transportes Lujav transportando maquinaria industrial",
    imagePosition: "object-center",
  },
  {
    title: "Contenedores",
    description:
      "Arrastre entre puerto, patio y planta, con seguimiento de la carga.",
    image: "/im2.jpg",
    imageAlt:
      "Tractocamión de Transportes Lujav con un contenedor sobre la plataforma",
    imagePosition: "object-[center_58%]",
  },
  {
    title: "México, EE.UU. y Centroamérica",
    description:
      "Cobertura nacional y servicio hacia Estados Unidos y Centroamérica.",
    image: "/img.jpg",
    imageAlt:
      "Plataformas de Transportes Lujav listas para una ruta de carga pesada",
    imagePosition: "object-[center_55%]",
  },
]

export function ServicesGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {services.map((service, index) => (
        <li key={service.title} className="h-full">
          <ScrollReveal delay={index * 0.08} className="h-full">
            <div className="flex h-full flex-col rounded-xl bg-neutral-50 p-5 ring-1 ring-neutral-200 sm:p-6">
              <span className="text-sm font-medium tabular-nums text-red-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-lg font-semibold tracking-tight text-neutral-950">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {service.description}
              </p>
            </div>
          </ScrollReveal>
        </li>
      ))}
    </ul>
  )
}

export function ServicesSection() {
  const scroller = useRef<HTMLUListElement>(null)
  const drag = useRef({ pointerId: -1, startX: 0, scrollLeft: 0 })

  const onPointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return
    if ((event.target as HTMLElement).closest("a")) return
    const el = scroller.current
    if (!el) return
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: el.scrollLeft,
    }
    el.style.scrollSnapType = "none"
    el.style.scrollBehavior = "auto"
    el.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    const el = scroller.current
    if (!el || drag.current.pointerId !== event.pointerId) return
    el.scrollLeft = drag.current.scrollLeft - (event.clientX - drag.current.startX)
  }

  const onPointerUp = (event: React.PointerEvent<HTMLUListElement>) => {
    const el = scroller.current
    if (!el || drag.current.pointerId !== event.pointerId) return
    drag.current.pointerId = -1
    el.style.scrollSnapType = ""
    el.style.scrollBehavior = ""
    const card = el.querySelector("li")
    if (!card) return
    const gap = Number.parseFloat(getComputedStyle(el).columnGap || "0") || 0
    const step = card.getBoundingClientRect().width + gap
    const index = Math.round(el.scrollLeft / step)
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: index * step, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <section
      aria-labelledby="services-heading"
      aria-roledescription="carrusel"
      className="overflow-x-clip border-t border-neutral-200 bg-white"
    >
      <ScrollReveal>
        <div className="mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6 sm:pt-20 lg:px-8">
        <p className="text-sm font-medium tracking-wide text-red-600">Servicios</p>
        <h2
          id="services-heading"
          className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl"
        >
          Lo que movemos
        </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08} className="@container relative mt-8 pb-12 sm:mt-10 sm:pb-20">
        <ul
          ref={scroller}
          className={cn(
            "flex cursor-grab snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth active:cursor-grabbing sm:gap-5",
            "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "[--inset:1rem] [--peek:2.75rem] sm:[--inset:max(1.5rem,calc((100cqw-72rem)/2+1.5rem))] sm:[--peek:4.5rem] lg:[--inset:max(2rem,calc((100cqw-72rem)/2+2rem))] lg:[--peek:6.5rem]",
            "ps-[var(--inset)] pe-[var(--peek)] scroll-ps-[var(--inset)]",
          )}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {services.map((service, index) => (
            <li
              key={service.title}
              className="relative flex h-[26rem] w-[calc(100cqw-var(--inset)-var(--peek))] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[1.75rem] bg-neutral-950 p-6 text-white sm:h-[32rem] sm:p-8"
            >
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.imageAlt ?? service.title}
                  fill
                  sizes="(min-width: 1024px) 72rem, 100vw"
                  className={cn("object-cover", service.imagePosition ?? "object-[center_42%]")}
                />
              ) : null}
              <div
                className={cn(
                  "pointer-events-none absolute inset-0",
                  service.image
                    ? "bg-gradient-to-t from-black/80 via-black/25 to-black/10"
                    : "bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,255,255,0.16),transparent_55%)]",
                )}
              />
              <div className="relative flex items-end justify-between gap-6">
                <div className="min-w-0">
                  <span className="text-sm font-medium tabular-nums text-white/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 max-w-md text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
                    {service.description}
                  </p>
                </div>
                <Link
                  href="/servicios"
                  className={cn(
                    buttonVariants(),
                    "h-11 shrink-0 bg-red-600 px-5 text-white hover:bg-red-700",
                  )}
                >
                  Ver servicios
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </section>
  )
}
