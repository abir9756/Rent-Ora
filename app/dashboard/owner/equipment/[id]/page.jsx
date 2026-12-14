import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ChevronRight } from "lucide-react"

import { EquipmentDetailView } from "@/components/all-equipment/detail/equipment-detail-view"
import { dashboardPath } from "@/lib/dashboard-routes"
import { requireDashboardUser, toDashboardUser } from "@/lib/dashboard-session"
import { getEquipmentById } from "@/lib/api/allEquipment"

export const dynamic = "force-dynamic"

export async function generateMetadata({ params }) {
  const { id } = await params

  try {
    const equipment = await getEquipmentById(id)

    if (!equipment) {
      return { title: "Equipment not found — RENTORA" }
    }

    return {
      title: `${equipment.equipmentName} — RENTORA`,
      description:
        equipment.description ||
        `Manage ${equipment.equipmentName} on your RENTORA dashboard.`,
    }
  } catch {
    return { title: "Equipment — RENTORA" }
  }
}

export default async function OwnerEquipmentDetailPage({ params }) {
  const user = toDashboardUser(await requireDashboardUser())

  if (user.role !== "owner") {
    redirect(dashboardPath(user.role))
  }

  const { id } = await params

  let equipment = null

  try {
    equipment = await getEquipmentById(id)
  } catch {
    equipment = null
  }

  if (!equipment) {
    notFound()
  }

  return (
    <EquipmentDetailView
      equipment={equipment}
      breadcrumb={
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/40">
          <Link href="/dashboard/owner" className="transition hover:text-white">
            Dashboard
          </Link>
          <ChevronRight className="size-3" />
          <Link
            href="/dashboard/owner/equipment"
            className="transition hover:text-white"
          >
            My Equipment
          </Link>
          <ChevronRight className="size-3" />
          <span className="max-w-[220px] truncate text-[#c4b5fd]">
            {equipment.equipmentName}
          </span>
        </nav>
      }
    />
  )
}
