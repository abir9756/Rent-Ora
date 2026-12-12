import { redirect } from "next/navigation"

import { AddEquipmentView } from "@/components/dashboard/owner/add-equipment-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Add Equipment — RENTORA",
  description: "Add new equipment to your RENTORA rental listings.",
}

export default async function AddEquipmentPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  return <AddEquipmentView user={user} />
}
