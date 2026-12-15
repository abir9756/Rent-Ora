import { notFound, redirect } from "next/navigation"

import { RentalDetailView } from "@/components/dashboard/customer/rental-detail-view"
import { getApplications } from "@/lib/action/application"
import { enrichAdminRentals } from "@/lib/admin-data"
import { getEquipmentById } from "@/lib/api/allEquipment"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Rental Details — RENTORA",
  description: "View rental, equipment, owner, and payment details.",
}

export default async function AdminRentalDetailPage({ params }) {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  const { id } = await params

  let rental = null
  let equipment = null

  try {
    const applications = await getApplications({})
    const list = Array.isArray(applications) ? applications : []
    const found = list.find((item) => String(item._id) === String(id)) ?? null

    if (found) {
      if (found.equipmentId) {
        try {
          equipment = await getEquipmentById(found.equipmentId)
        } catch {
          equipment = null
        }
      }

      rental =
        enrichAdminRentals([found], equipment ? [equipment] : [])[0] ?? found
    }
  } catch {
    rental = null
  }

  if (!rental) {
    notFound()
  }

  return (
    <RentalDetailView
      rental={rental}
      equipment={equipment}
      dashboardHref="/dashboard/admin"
      rentalsHref="/dashboard/admin/rentals"
      rentalsLabel="All Rentals"
      backLabel="Back to All Rentals"
      subtitle="Review the customer, equipment, owner, and payment information."
    />
  )
}
