import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import { ScrollReveal } from "@/components/scroll-reveal"
import { ServicesSection } from "@/components/services-section"
import { buttonVariants } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <section className="relative isolate -mt-[6rem] h-dvh overflow-hidden sm:-mt-[6.5rem]">
        <Image
          src="/hero.jpeg"
          alt="Tractocamión de Transportes Lujav trasladando carga sobredimensionada"
          fill
          priority
          sizes="100vw"
          className="object-cover max-sm:object-[42%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />
        <ScrollReveal className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[6rem] sm:px-6 sm:pb-16 sm:pt-[6.5rem] lg:px-8">
          <h1 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Carga pesada, a tiempo y en todo México.
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-sm leading-6 text-white/80 sm:mt-4 sm:text-lg sm:leading-7">
            Movemos equipo industrial y carga sobredimensionada con la flota
            de Transportes Lujav.
          </p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row">
            <Link
              href="/servicios"
              className={cn(
                buttonVariants(),
                "h-12 w-full justify-center bg-red-600 px-5 text-white hover:bg-red-700 sm:h-11 sm:w-auto",
              )}
            >
              Ver servicios
            </Link>
            <Link
              href="/contacto"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-12 w-full justify-center border-white/30 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white sm:h-11 sm:w-auto",
              )}
            >
              Contacto
            </Link>
          </div>
        </ScrollReveal>
      </section>
      <ServicesSection />
    </main>
  )
}
