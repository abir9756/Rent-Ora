import { redirect } from "next/navigation"

import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function CustomerDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  return <DashboardOverview user={user} equipment={[]} />
}
