import { ScrollReveal } from "@/components/scroll-reveal"

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <ScrollReveal className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-sm font-medium tracking-wide text-red-600">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-neutral-600 sm:mt-4 sm:text-lg sm:leading-7">
        {description}
      </p>
    </ScrollReveal>
  )
}
