import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"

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
    </main>
  )
}
