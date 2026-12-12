import { notFound } from "next/navigation"

import { EquipmentDetailView } from "@/components/all-equipment/detail/equipment-detail-view"
import { Footer } from "@/components/home/footer"
import { getEquipmentById } from "@/lib/api/allEquipment"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }) {
  const { id } = await params

  try {
    const equipment = await getEquipmentById(id)

    if (!equipment) {
      return { title: "Equipment not found — RENTORA" }
    }

    return {
      title: `${equipment.equipmentName} — RENTORA`,
      description:
        equipment.description ||
        `Rent ${equipment.equipmentName} in ${equipment.location || "Bangladesh"} on RENTORA.`,
    }
  } catch {
    return { title: "Equipment — RENTORA" }
  }
}

export default async function EquipmentDetailPage({ params }) {
  const { id } = await params

  let equipment = null

  try {
    equipment = await getEquipmentById(id)
  } catch {
    equipment = null
  }

  if (!equipment) {
    notFound()
  }

  return (
    <div className="min-h-svh overflow-x-hidden text-white">
      <main>
        <EquipmentDetailView equipment={equipment} />
      </main>

      <Footer />
    </div>
  )
}
