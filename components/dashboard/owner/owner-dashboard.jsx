"use client"

import { CalendarDays, DollarSign, Package, Star } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"

const stats = [
  {
    label: "Total Equipment",
    value: "12",
    foot: "+2 new",
    footClass: "text-emerald-400",
    icon: Package,
    iconClass: "bg-sky-500/15 text-sky-300",
  },
  {
    label: "Total Rentals",
    value: "28",
    foot: "+12%",
    footClass: "text-emerald-400",
    icon: CalendarDays,
    iconClass: "bg-violet-500/15 text-violet-300",
  },
  {
    label: "Total Earnings",
    value: "$8,450",
    foot: "+18%",
    footClass: "text-emerald-400",
    icon: DollarSign,
    iconClass: "bg-emerald-500/15 text-emerald-300",
  },
  {
    label: "Pending Requests",
    value: "5",
    foot: "View Details",
    footClass: "text-[#c4b5fd]",
    link: true,
    icon: Star,
    iconClass: "bg-amber-400/15 text-amber-300",
  },
]

const promo = {
  title: "Add More Equipment and Grow Your Business",
  cta: "Add Equipment",
  href: "/dashboard/owner/new",
}

export function OwnerDashboard({ user, equipment = [] }) {
  return (
    <DashboardOverview
      user={user}
      equipment={equipment}
      eyebrow="Owner Dashboard"
      subtitle="Manage your equipment and rental activities from your owner dashboard."
      cta={{ label: "Add New Equipment", href: "/dashboard/owner/new" }}
      stats={stats}
      promo={promo}
    />
  )
}
