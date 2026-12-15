import { redirect } from "next/navigation"

import { AdminDashboard } from "@/components/dashboard/admin/admin-dashboard"
import { getApplications } from "@/lib/action/application"
import { getEquipment } from "@/lib/api/allEquipment"
import { getPayments } from "@/lib/api/payments"
import { getUser } from "@/lib/api/users"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

function toList(result) {
  return result.status === "fulfilled" && Array.isArray(result.value)
    ? result.value
    : []
}

export default async function AdminDashboardPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  const [usersResult, equipmentResult, rentalsResult, paymentsResult] =
    await Promise.allSettled([
      getUser(""),
      getEquipment(""),
      getApplications({}),
      getPayments(),
    ])

  return (
    <AdminDashboard
      user={user}
      users={toList(usersResult)}
      equipment={toList(equipmentResult)}
      rentals={toList(rentalsResult)}
      payments={toList(paymentsResult)}
    />
  )
}
