"use client"

import { CalendarDays, Heart, Package, Wallet } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"

const stats = [
  {
    label: "Active Rentals",
    value: "2",
    foot: "+1 this week",
    footClass: "text-emerald-400",
    icon: CalendarDays,
    iconClass: "bg-violet-500/15 text-violet-300",
  },
  {
    label: "Total Rentals",
    value: "8",
    foot: "+12%",
    footClass: "text-emerald-400",
    icon: Package,
    iconClass: "bg-sky-500/15 text-sky-300",
  },
  {
    label: "Total Spent",
    value: "$4,120",
    foot: "+8%",
    footClass: "text-emerald-400",
    icon: Wallet,
    iconClass: "bg-emerald-500/15 text-emerald-300",
  },
  {
    label: "Saved Equipment",
    value: "5",
    foot: "View Saved",
    footClass: "text-[#c4b5fd]",
    link: true,
    icon: Heart,
    iconClass: "bg-rose-500/15 text-rose-300",
  },
]

const promo = {
  title: "Need Equipment for Your Next Project?",
  cta: "Browse Equipment",
  href: "/all-equipment",
}

export function CustomerDashboard({ user, equipment = [] }) {
  return (
    <DashboardOverview
      user={user}
      equipment={equipment}
      eyebrow="Customer Dashboard"
      subtitle="Track your rentals, saved equipment and upcoming bookings in one place."
      cta={{ label: "Browse Equipment", href: "/all-equipment" }}
      stats={stats}
      promo={promo}
    />
  )
}
