import { PaymentView } from "@/components/payment/payment-view"
import { getEquipmentById } from "@/lib/api/allEquipment"
import { getApplications } from "@/lib/action/application"
import { getDashboardUser } from "@/lib/dashboard-session"
import {
  isEquipmentApproved,
  isEquipmentRejected,
} from "@/lib/equipment-status"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Complete Your Payment — RENTORA",
  description:
    "Choose a payment method and complete your equipment rental securely.",
}

const DAY_MS = 24 * 60 * 60 * 1000

function parseDate(value, fallback) {
  if (typeof value !== "string" || value === "") {
    return fallback
  }

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? fallback : date
}

export default async function PaymentPage({ searchParams }) {
  const params = (await searchParams) ?? {}
  const equipmentId =
    typeof params.equipmentId === "string" ? params.equipmentId : ""
  const user = await getDashboardUser()

  let equipment = null
  let error = ""

  try {
    if (equipmentId) {
      equipment = await getEquipmentById(equipmentId)

      if (!equipment) {
        error = "This equipment could not be found."
      } else if (!isEquipmentApproved(equipment.status)) {
        error = isEquipmentRejected(equipment.status)
          ? "This equipment was not approved for rental."
          : "This equipment is awaiting admin approval and cannot be rented yet."
      }
    } else if (user?.id) {
      // Direct visits pay for the most recent rental application.
      const result = await getApplications({ userId: user.id })
      const applications = Array.isArray(result) ? result : []

      equipment =
        [...applications].sort(
          (a, b) => new Date(b.appliedAt ?? 0) - new Date(a.appliedAt ?? 0)
        )[0] ?? null
    }
  } catch (loadError) {
    error = loadError.message || "Failed to load your rental details."
  }

  const now = new Date()
  const start = parseDate(params.start, now)
  const end = parseDate(params.end, null)
  const endDate = end && end > start ? end : new Date(start.getTime() + DAY_MS)
  const quantity = Math.max(1, Number(params.quantity) || 1)

  // When /payment loads an existing rental application, its id lets the
  // backend mark that exact application as paid.
  const applicationId =
    !equipmentId && equipment?._id ? String(equipment._id) : ""
  const rentalEquipmentId = equipmentId
    ? String(equipmentId)
    : equipment?.equipmentId
      ? String(equipment.equipmentId)
      : ""

  return (
    <PaymentView
      equipment={equipment}
      equipmentId={rentalEquipmentId}
      applicationId={applicationId}
      signedIn={Boolean(user)}
      error={error}
      startDate={start.toISOString()}
      endDate={endDate.toISOString()}
      quantity={quantity}
    />
  )
}
