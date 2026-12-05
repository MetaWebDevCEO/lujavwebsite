import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"
import { ServicesGrid } from "@/components/services-section"

export const metadata: Metadata = {
  title: "Servicios | Transportes Lujav",
  description:
    "Transporte de carga pesada, sobredimensionada y logística en todo México.",
}

export default function ServiciosPage() {
  return (
    <main className="flex-1 bg-white">
      <PageIntro
        eyebrow="Servicios"
        title="Soluciones de transporte y logística."
        description="Carga pesada, sobredimensionada y operaciones especializadas con cobertura nacional."
      />
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <ServicesGrid />
      </div>
    </main>
  )
}
