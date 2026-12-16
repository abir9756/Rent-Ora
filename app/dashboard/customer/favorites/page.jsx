import { redirect } from "next/navigation"

import { FavoritesView } from "@/components/dashboard/customer/favorites-view"
import { getEquipment } from "@/lib/api/allEquipment"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { isEquipmentApproved } from "@/lib/equipment-status"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "My Favorites — RENTORA",
  description: "Your saved equipment for quick access.",
}

export default async function CustomerFavoritesPage() {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "customer") {
    redirect(dashboardPath(user.role))
  }

  let equipment = []

  try {
    const data = await getEquipment("")

    if (Array.isArray(data)) {
      equipment = data.filter((item) => isEquipmentApproved(item.status))
    }
  } catch {
    equipment = []
  }

  return <FavoritesView equipment={equipment} />
}
