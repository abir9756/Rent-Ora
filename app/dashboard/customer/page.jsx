import { redirect } from "next/navigation"

import { CustomerDashboard } from "@/components/dashboard/customer/customer-dashboard"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function CustomerDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  return <CustomerDashboard user={user} equipment={[]} />
}
