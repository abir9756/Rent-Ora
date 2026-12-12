import { redirect } from "next/navigation"

import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function DashboardIndexPage() {
  const user = toDashboardUser(await requireDashboardUser())

  redirect(dashboardPath(user.role))
}
