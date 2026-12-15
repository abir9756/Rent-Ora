import { redirect } from "next/navigation"

import { OwnerDashboard } from "@/components/dashboard/owner/owner-dashboard"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { getOwnerEquipment, getOwnerRentals } from "@/lib/owner-data"

export const dynamic = "force-dynamic"

export default async function OwnerDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  const equipment = await getOwnerEquipment(user.email)
  const rentals = await getOwnerRentals(equipment)

  return <OwnerDashboard user={user} equipment={equipment} rentals={rentals} />
}
