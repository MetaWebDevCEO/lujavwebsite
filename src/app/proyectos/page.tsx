import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Proyectos | Transportes Lujav",
  description:
    "Proyectos de transporte especial y carga sobredimensionada de Transportes Lujav.",
}

export default function ProyectosPage() {
  return (
    <main className="flex-1 bg-white">
      <PageIntro
        eyebrow="Proyectos"
        title="Trabajos reales en campo."
        description="Casos de carga industrial, equipos pesados y operaciones especiales."
      />
    </main>
  )
}
