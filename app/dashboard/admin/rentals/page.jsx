import { redirect } from "next/navigation"

import { AllRentalsView } from "@/components/dashboard/admin/all-rentals-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "All Rentals — RENTORA",
  description: "Monitor all rental bookings.",
}

export default async function AdminRentalsPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "admin") {
    redirect(dashboardPath(user.role))
  }

  return <AllRentalsView />
}
