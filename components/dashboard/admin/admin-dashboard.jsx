"use client"

import { ClipboardCheck, DollarSign, Package, Users } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"
import { formatPrice } from "@/components/all-equipment/equipment-utils"
import { fromMinorUnits } from "@/lib/payment"

function isSuccessfulPayment(payment) {
  const status = String(
    payment?.payment_status ?? payment?.status ?? ""
  ).toLowerCase()

  return status === "paid" || status === "complete"
}

const promo = {
  title: "Keep the RENTORA Marketplace Running Smoothly",
  cta: "Review Equipment",
  href: "/dashboard/admin/equipment",
}

export function AdminDashboard({
  user,
  users = [],
  equipment = [],
  rentals = [],
  payments = [],
}) {
  const userList = Array.isArray(users) ? users : []
  const equipmentList = Array.isArray(equipment) ? equipment : []
  const rentalList = Array.isArray(rentals) ? rentals : []
  const paymentList = Array.isArray(payments) ? payments : []

  const pendingApprovals = equipmentList.filter(
    (item) => String(item?.status ?? "").toLowerCase() === "pending"
  ).length
  const categoryCount = new Set(
    equipmentList.map((item) => item?.category).filter(Boolean)
  ).size

  const paidPayments = paymentList.filter(isSuccessfulPayment)
  const revenue = paidPayments.reduce(
    (sum, payment) =>
      sum + (fromMinorUnits(payment?.amount_total, payment?.currency) ?? 0),
    0
  )

  const stats = [
    {
      label: "Total Users",
      value: String(userList.length),
      foot: "Registered accounts",
      footClass: "text-white/35",
      icon: Users,
      iconClass: "bg-sky-500/15 text-sky-300",
    },
    {
      label: "Total Equipment",
      value: String(equipmentList.length),
      foot: categoryCount
        ? `Across ${categoryCount} categories`
        : "No equipment listed",
      footClass: "text-white/35",
      icon: Package,
      iconClass: "bg-violet-500/15 text-violet-300",
    },
    {
      label: "Pending Approvals",
      value: String(pendingApprovals),
      foot: pendingApprovals ? "Needs review" : "All caught up",
      footClass: pendingApprovals ? "text-amber-300" : "text-emerald-400",
      link: true,
      href: "/dashboard/admin/equipment",
      icon: ClipboardCheck,
      iconClass: "bg-amber-400/15 text-amber-300",
    },
    {
      label: "Platform Revenue",
      value: formatPrice(revenue),
      foot: `${paidPayments.length} successful payment${
        paidPayments.length === 1 ? "" : "s"
      }`,
      footClass: paidPayments.length ? "text-emerald-400" : "text-white/35",
      icon: DollarSign,
      iconClass: "bg-emerald-500/15 text-emerald-300",
    },
  ]

  return (
    <DashboardOverview
      user={user}
      equipment={rentalList}
      eyebrow="Admin Dashboard"
      subtitle="Keep an eye on users, listings and approvals across the RENTORA marketplace."
      cta={{ label: "Review Equipment", href: "/dashboard/admin/equipment" }}
      stats={stats}
      promo={promo}
      recentHref="/dashboard/admin/rentals"
    />
  )
}
