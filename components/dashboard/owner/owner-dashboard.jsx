"use client"

import { CalendarDays, DollarSign, Package, Star } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"
import { formatPrice } from "@/components/all-equipment/equipment-utils"

function isPaid(rental) {
  const status = String(rental?.paymentStatus ?? "").toLowerCase()

  return status === "paid" || status === "confirmed"
}

const promo = {
  title: "Add More Equipment and Grow Your Business",
  cta: "Add Equipment",
  href: "/dashboard/owner/new",
}

export function OwnerDashboard({ user, equipment = [], rentals = [] }) {
  const equipmentList = Array.isArray(equipment) ? equipment : []
  const rentalList = Array.isArray(rentals) ? rentals : []

  const pendingApprovals = equipmentList.filter((item) => {
    const status = String(item?.status ?? "").toLowerCase()

    return status === "pending"
  }).length

  const paidRentals = rentalList.filter(isPaid)
  const pendingRequests = rentalList.length - paidRentals.length
  const totalEarnings = paidRentals.reduce(
    (sum, rental) => sum + (Number(rental?.rentalPrice) || 0),
    0
  )

  const stats = [
    {
      label: "Total Equipment",
      value: String(equipmentList.length),
      foot: pendingApprovals
        ? `${pendingApprovals} pending approval`
        : "Listed equipment",
      footClass: pendingApprovals ? "text-amber-300" : "text-white/35",
      icon: Package,
      iconClass: "bg-sky-500/15 text-sky-300",
    },
    {
      label: "Total Rentals",
      value: String(rentalList.length),
      foot: "All time",
      footClass: "text-[#c4b5fd]",
      icon: CalendarDays,
      iconClass: "bg-violet-500/15 text-violet-300",
    },
    {
      label: "Total Earnings",
      value: formatPrice(totalEarnings),
      foot: `${paidRentals.length} paid rental${
        paidRentals.length === 1 ? "" : "s"
      }`,
      footClass: paidRentals.length ? "text-emerald-400" : "text-white/35",
      icon: DollarSign,
      iconClass: "bg-emerald-500/15 text-emerald-300",
    },
    {
      label: "Pending Requests",
      value: String(pendingRequests),
      foot: "View Details",
      footClass: "text-[#c4b5fd]",
      link: true,
      href: "/dashboard/owner/rentals",
      icon: Star,
      iconClass: "bg-amber-400/15 text-amber-300",
    },
  ]

  return (
    <DashboardOverview
      user={user}
      equipment={rentalList}
      eyebrow="Owner Dashboard"
      subtitle="Manage your equipment and rental activities from your owner dashboard."
      cta={{ label: "Add New Equipment", href: "/dashboard/owner/new" }}
      stats={stats}
      promo={promo}
      recentHref="/dashboard/owner/rentals"
    />
  )
}
