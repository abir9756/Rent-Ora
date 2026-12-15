"use client"

import { CalendarDays, Heart, Package, Wallet } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"
import { formatPrice } from "@/components/all-equipment/equipment-utils"
import { useFavorites } from "@/lib/favorites"

function isConfirmed(rental) {
  const status = String(rental?.paymentStatus ?? "").toLowerCase()

  return status === "paid" || status === "confirmed"
}

function getRentalTime(rental) {
  const value = rental?.paidAt ?? rental?.appliedAt ?? rental?.createdAt
  const time = new Date(value ?? "").getTime()

  return Number.isNaN(time) ? 0 : time
}

function isClosed(rental) {
  const status = String(
    rental?.bookingStatus ?? rental?.status ?? ""
  ).toLowerCase()

  return (
    status === "completed" || status === "cancelled" || status === "canceled"
  )
}

function isActive(rental) {
  if (!isConfirmed(rental) || isClosed(rental)) {
    return false
  }

  const end = new Date(rental?.endDate ?? "")

  if (Number.isNaN(end.getTime())) {
    return true
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return end.getTime() >= today.getTime()
}

const promo = {
  title: "Need Equipment for Your Next Project?",
  cta: "Browse Equipment",
  href: "/all-equipment",
}

export function CustomerDashboard({
  user,
  rentals = [],
  spent = null,
  paymentCount = null,
}) {
  const list = Array.isArray(rentals) ? rentals : []
  const { favorites, ready } = useFavorites()

  const confirmedRentals = list.filter(isConfirmed)
  const recentRentals = [...confirmedRentals]
    .sort((a, b) => getRentalTime(b) - getRentalTime(a))
    .slice(0, 3)
  const activeRentals = list.filter(isActive)
  const fallbackSpent = confirmedRentals.reduce(
    (sum, rental) => sum + (Number(rental.rentalPrice) || 0),
    0
  )
  const totalSpent = Number.isFinite(spent) ? spent : fallbackSpent
  const totalPayments = Number.isFinite(paymentCount)
    ? paymentCount
    : confirmedRentals.length

  const stats = [
    {
      label: "Active Rentals",
      value: String(activeRentals.length),
      foot: activeRentals.length ? "In progress now" : "No active rentals",
      footClass: activeRentals.length ? "text-emerald-400" : "text-white/35",
      icon: CalendarDays,
      iconClass: "bg-violet-500/15 text-violet-300",
    },
    {
      label: "Total Rentals",
      value: String(list.length),
      foot: "All time",
      footClass: "text-[#c4b5fd]",
      icon: Package,
      iconClass: "bg-sky-500/15 text-sky-300",
    },
    {
      label: "Total Spent",
      value: formatPrice(totalSpent),
      foot: `${totalPayments} payment${
        totalPayments === 1 ? "" : "s"
      } confirmed`,
      footClass: totalPayments ? "text-emerald-400" : "text-white/35",
      icon: Wallet,
      iconClass: "bg-emerald-500/15 text-emerald-300",
    },
    {
      label: "Saved Equipment",
      value: ready ? String(favorites.length) : "—",
      foot: "View Saved",
      footClass: "text-[#c4b5fd]",
      link: true,
      href: "/dashboard/customer/favorites",
      icon: Heart,
      iconClass: "bg-rose-500/15 text-rose-300",
    },
  ]

  return (
    <DashboardOverview
      user={user}
      equipment={recentRentals}
      eyebrow="Customer Dashboard"
      subtitle="Track your rentals, saved equipment and upcoming bookings in one place."
      cta={{ label: "Browse Equipment", href: "/all-equipment" }}
      stats={stats}
      promo={promo}
      recentHref="/dashboard/customer/rentals"
      showRenter={false}
    />
  )
}
