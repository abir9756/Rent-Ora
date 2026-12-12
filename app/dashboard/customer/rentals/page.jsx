import { redirect } from "next/navigation"

import { MyRentalsView } from "@/components/dashboard/customer/my-rentals-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "My Rentals — RENTORA",
  description: "Track and manage your equipment rentals in one place.",
}

export default async function CustomerRentalsPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  return <MyRentalsView />
}
