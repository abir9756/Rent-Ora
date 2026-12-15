import { notFound, redirect } from "next/navigation"

import { RentalDetailView } from "@/components/dashboard/customer/rental-detail-view"
import { getApplications } from "@/lib/action/application"
import { getEquipmentById } from "@/lib/api/allEquipment"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Rental Details — RENTORA",
  description: "View your rental, equipment, and payment details.",
}

export default async function CustomerRentalDetailPage({ params }) {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  const { id } = await params

  let rental = null

  try {
    const applications = await getApplications({ userId: user.id })
    const list = Array.isArray(applications) ? applications : []

    rental = list.find((item) => String(item._id) === String(id)) ?? null
  } catch {
    rental = null
  }

  if (!rental) {
    notFound()
  }

  let equipment = null

  if (rental.equipmentId) {
    try {
      equipment = await getEquipmentById(rental.equipmentId)
    } catch {
      equipment = null
    }
  }

  return <RentalDetailView rental={rental} equipment={equipment} />
}
