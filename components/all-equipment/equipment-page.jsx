import { AllEquipmentView } from "@/components/all-equipment/all-equipment-view"
import { Footer } from "@/components/home/footer"
import { getEquipment } from "@/lib/api/allEquipment"

export async function EquipmentPage() {
  let equipment = []
  let failed = false

  try {
    const data = await getEquipment("")
    console.log("allEquipment", data)

    if (Array.isArray(data)) {
      equipment = data
    }
  } catch (error) {
    console.error("Failed to load equipment:", error)
    failed = true
  }

  return (
    <div className="min-h-svh overflow-x-hidden text-white">
      <main>
        <AllEquipmentView equipment={equipment} failed={failed} />
      </main>

      <Footer />
    </div>
  )
}
