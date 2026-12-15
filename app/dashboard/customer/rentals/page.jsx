import { redirect } from "next/navigation"

import { MyRentalsView } from "@/components/dashboard/customer/my-rentals-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { getApplications } from "@/lib/action/application"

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

  let application = []

  try {
    const data = await getApplications({ userId: user.id })

    if (Array.isArray(data)) {
      application = data
    }
  } catch {
    application = []
  }

  return <MyRentalsView application={application} />
}
