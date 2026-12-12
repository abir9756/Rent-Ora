import { redirect } from "next/navigation"

import { MyEquipmentView } from "@/components/dashboard/owner/my-equipment-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "My Equipment — RENTORA",
  description: "Manage your added equipment.",
}

export default async function MyEquipmentPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  return <MyEquipmentView />
}
