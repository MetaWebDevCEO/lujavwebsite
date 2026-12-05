import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Flash Quote | Transportes Lujav",
  description:
    "Cotiza rápido tu servicio de transporte y logística con Transportes Lujav.",
}

export default function FlashQuotePage() {
  return (
    <main className="flex-1 bg-white">
      <PageIntro
        eyebrow="Flash Quote"
        title="Cotización rápida."
        description="Cuéntanos origen, destino y tipo de carga para enviarte una respuesta ágil."
      />
    </main>
  )
}
