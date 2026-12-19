import { redirect } from "next/navigation"

import { FavoritesView } from "@/components/dashboard/customer/favorites-view"
import { deleteFavorite, getFavorites } from "@/lib/action/allEquipment"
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

  let favoriteIds = []

  try {
    const favorites = await getFavorites()

    if (Array.isArray(favorites)) {
      favoriteIds = favorites
        .map((favorite) =>
          String(
            favorite?.equipmentId ??
              favorite?.equipment?._id ??
              favorite?._id ??
              ""
          )
        )
        .filter(Boolean)
    }
  } catch {
    favoriteIds = []
  }

  let equipment = []

  try {
    const data = await getEquipment("")

    if (Array.isArray(data) && favoriteIds.length > 0) {
      const byId = new Map(data.map((item) => [String(item._id), item]))

      equipment = favoriteIds
        .map((id) => byId.get(String(id)))
        .filter((item) => item && isEquipmentApproved(item.status))
    }
  } catch {
    equipment = []
  }

  return (
    <FavoritesView
      key={equipment.map((item) => item._id).join(",")}
      equipment={equipment}
      removeFavoriteAction={deleteFavorite}
    />
  )
}
