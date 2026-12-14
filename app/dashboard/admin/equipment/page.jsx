import { redirect } from "next/navigation"

import { AllEquipmentView } from "@/components/dashboard/admin/all-equipment-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "All Equipment — RENTORA",
  description: "Manage all equipment on the platform.",
}

export default async function AdminEquipmentPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  return <AllEquipmentView />
}
