import { redirect } from "next/navigation"

import { MyEquipmentRentalView } from "@/components/dashboard/owner/my-equipment-rental-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { getOwnerEquipment, getOwnerRentals } from "@/lib/owner-data"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "My Equipment Rental — RENTORA",
  description: "Track all rental bookings for your equipment.",
}

export default async function MyEquipmentRentalPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  const equipment = await getOwnerEquipment(user.email)
  const rentals = await getOwnerRentals(equipment)

  return <MyEquipmentRentalView rentals={rentals} />
}
