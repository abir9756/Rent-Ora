import { getApplications } from "@/lib/action/application"
import { getEquipment } from "@/lib/api/allEquipment"

function getTime(value) {
  const time = new Date(value ?? "").getTime()

  return Number.isNaN(time) ? 0 : time
}

export function enrichAdminRentals(applications = [], equipment = []) {
  const equipmentList = Array.isArray(equipment) ? equipment : []
  const applicationsList = Array.isArray(applications) ? applications : []
  const equipmentById = new Map(
    equipmentList.map((item) => [String(item._id), item])
  )

  return applicationsList
    .map((rental) => {
      const item = equipmentById.get(String(rental?.equipmentId ?? "")) ?? {}
      const ownerName =
        item.ownerName ||
        item.owner?.name ||
        item.ownerEmail ||
        item.owner?.email ||
        "—"
      const ownerEmail = item.ownerEmail || item.owner?.email || ""

      return {
        ...rental,
        equipmentName: rental.equipmentName || item.equipmentName || "—",
        equipmentImage: rental.equipmentImage || item.equipmentImage || "",
        category: rental.category || item.category || "",
        location: rental.location || item.location || "",
        rentalPrice: rental.rentalPrice ?? rental.amount ?? 0,
        ownerName,
        ownerEmail,
        customer: rental.customer ?? {
          name: rental.applicantName || rental.email || "Customer",
          email: rental.email || "",
          image: "",
        },
      }
    })
    .sort((a, b) => getTime(b.appliedAt) - getTime(a.appliedAt))
}

export async function getAdminRentals() {
  const [applicationsResult, equipmentResult] = await Promise.allSettled([
    getApplications({}),
    getEquipment(""),
  ])

  const applications =
    applicationsResult.status === "fulfilled" &&
    Array.isArray(applicationsResult.value)
      ? applicationsResult.value
      : []
  const equipment =
    equipmentResult.status === "fulfilled" &&
    Array.isArray(equipmentResult.value)
      ? equipmentResult.value
      : []

  return enrichAdminRentals(applications, equipment)
}
