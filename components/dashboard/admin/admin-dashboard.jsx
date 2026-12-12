"use client"

import { ClipboardCheck, DollarSign, Package, Users } from "lucide-react"

import { DashboardOverview } from "@/components/dashboard/shared/dashboard-overview"

const stats = [
  {
    label: "Total Users",
    value: "4",
    foot: "+1 new",
    footClass: "text-emerald-400",
    icon: Users,
    iconClass: "bg-sky-500/15 text-sky-300",
  },
  {
    label: "Total Equipment",
    value: "26",
    foot: "Across 7 categories",
    footClass: "text-white/40",
    icon: Package,
    iconClass: "bg-violet-500/15 text-violet-300",
  },
  {
    label: "Pending Approvals",
    value: "5",
    foot: "Needs review",
    footClass: "text-amber-300",
    icon: ClipboardCheck,
    iconClass: "bg-amber-400/15 text-amber-300",
  },
  {
    label: "Platform Revenue",
    value: "$48,200",
    foot: "+18%",
    footClass: "text-emerald-400",
    icon: DollarSign,
    iconClass: "bg-emerald-500/15 text-emerald-300",
  },
]

const promo = {
  title: "Keep the RENTORA Marketplace Running Smoothly",
  cta: "Review Equipment",
  href: "/all-equipment",
}

export function AdminDashboard({ user, equipment = [] }) {
  return (
    <DashboardOverview
      user={user}
      equipment={equipment}
      eyebrow="Admin Dashboard"
      subtitle="Keep an eye on users, listings and approvals across the RENTORA marketplace."
      cta={{ label: "Review Equipment", href: "/all-equipment" }}
      stats={stats}
      promo={promo}
    />
  )
}
