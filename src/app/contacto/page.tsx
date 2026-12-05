import type { Metadata } from "next"

import { PageIntro } from "@/components/page-intro"

export const metadata: Metadata = {
  title: "Contacto | Transportes Lujav",
  description:
    "Contacta a Transportes Lujav para transporte y logística en México.",
}

export default function ContactoPage() {
  return (
    <main className="flex-1 bg-white">
      <PageIntro
        eyebrow="Contacto"
        title="Hablemos de tu próximo envío."
        description="Estamos listos para atender cotizaciones, operaciones y seguimiento."
      />
    </main>
  )
}
