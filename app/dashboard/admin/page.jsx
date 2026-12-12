import { redirect } from "next/navigation"

import { AdminDashboard } from "@/components/dashboard/admin/admin-dashboard"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  return <AdminDashboard user={user} equipment={[]} />
}
