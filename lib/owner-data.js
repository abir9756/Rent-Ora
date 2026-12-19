import { getEquipment } from "@/lib/api/allEquipment"
import { getEquipmentByEmail } from "@/lib/action/allEquipment"
import { getApplications } from "@/lib/action/application"

function isOwnedBy(item, email) {
  const target = String(email ?? "").toLowerCase()

  if (!target) return false

  const ownerEmail = String(
    item?.ownerEmail ?? item?.owner?.email ?? ""
  ).toLowerCase()

  return ownerEmail === target
}

export async function getOwnerEquipment(email) {
  try {
    const data = await getEquipmentByEmail(email)

    if (Array.isArray(data)) {
      return data
    }
  } catch {
    // Fall back to filtering the full list when the owner endpoint fails.
  }

  try {
    const data = await getEquipment("")

    if (Array.isArray(data)) {
      return data.filter((item) => isOwnedBy(item, email))
    }
  } catch {
    // Ignore and return an empty list below.
  }

  return []
}

export async function getOwnerRentals(equipment = []) {
  const equipmentList = Array.isArray(equipment) ? equipment : []
  const equipmentById = new Map(
    equipmentList.map((item) => [String(item._id), item])
  )

  if (equipmentById.size === 0) {
    return []
  }

  try {
    const applications = await getApplications({})

    if (!Array.isArray(applications)) {
      return []
    }

    return applications
      .filter((rental) => equipmentById.has(String(rental?.equipmentId ?? "")))
      .map((rental) => {
        const item = equipmentById.get(String(rental?.equipmentId ?? "")) ?? {}

        return {
          ...rental,
          equipmentName: rental.equipmentName || item.equipmentName || "—",
          equipmentImage: rental.equipmentImage || item.equipmentImage || "",
          category: rental.category || item.category || "",
          location: rental.location || item.location || "",
          rentalType: rental.rentalType || item.rentalType || "Daily",
        }
      })
      .sort((a, b) => {
        const aTime = new Date(a?.appliedAt ?? a?.createdAt ?? 0).getTime()
        const bTime = new Date(b?.appliedAt ?? b?.createdAt ?? 0).getTime()

        return (
          (Number.isNaN(bTime) ? 0 : bTime) - (Number.isNaN(aTime) ? 0 : aTime)
        )
      })
  } catch {
    return []
  }
}
