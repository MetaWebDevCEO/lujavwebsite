import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Nosotros | Transportes Lujav",
  description:
    "Conoce a Transportes Lujav: flota, experiencia y cobertura en México.",
}

export default function NosotrosPage() {
  return (
    <main className="flex-1 bg-white">
      <PageIntro
        eyebrow="Nosotros"
        title="Una empresa hecha para mover lo difícil."
        description="Experiencia, flota y operación en campo para proyectos industriales en todo el país."
      />
    </main>
  )
}
