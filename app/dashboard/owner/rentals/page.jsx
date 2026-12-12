import { redirect } from "next/navigation"

import { MyEquipmentRentalView } from "@/components/dashboard/owner/my-equipment-rental-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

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

  return <MyEquipmentRentalView />
}
