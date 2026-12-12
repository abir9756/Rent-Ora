import { redirect } from "next/navigation"

import { OwnerDashboard } from "@/components/dashboard/owner/owner-dashboard"
import { getEquipment } from "@/lib/api/allEquipment"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function OwnerDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  let equipment = []

  try {
    const data = await getEquipment("")

    if (Array.isArray(data)) {
      equipment = data
    }
  } catch {
    equipment = []
  }

  return <OwnerDashboard user={user} equipment={equipment} />
}
