import { redirect } from "next/navigation"

import { AllUsersView } from "@/components/dashboard/admin/all-users-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { getUser } from "@/lib/api/users"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "All Users — RENTORA",
  description: "Manage all registered users on the platform.",
}

export default async function AdminUsersPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  let users = []
  let failed = false

  try {
    users = await getUser("")
  } catch (error) {
    console.error("Failed to load users:", error)
    failed = true
  }

  return <AllUsersView users={users} currentUserId={user.id} failed={failed} />
}
