"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  ClipboardCheck,
  DollarSign,
  Heart,
  Package,
  Star,
  Users,
  Wallet,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { roleLabels } from "@/lib/dashboard-routes"
import {
  getEquipmentImage,
  getStatusMeta,
} from "@/components/all-equipment/equipment-utils"

const overviewByRole = {
  owner: {
    eyebrow: "Owner Dashboard",
    subtitle:
      "Manage your equipment and rental activities from your owner dashboard.",
    cta: "Add New Equipment",
    ctaSoon: true,
    stats: [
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
    ],
    promo: {
      title: "Add More Equipment and Grow Your Business",
      cta: "Add Equipment",
      ctaSoon: true,
    },
  },
  customer: {
    eyebrow: "Customer Dashboard",
    subtitle:
      "Track your rentals, saved equipment and upcoming bookings in one place.",
    cta: "Browse Equipment",
    ctaHref: "/all-equipment",
    stats: [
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
    ],
    promo: {
      title: "Need Equipment for Your Next Project?",
      cta: "Browse Equipment",
      ctaHref: "/all-equipment",
    },
  },
  admin: {
    eyebrow: "Admin Dashboard",
    subtitle:
      "Keep an eye on users, listings and approvals across the RENTORA marketplace.",
    cta: "Review Equipment",
    ctaHref: "/all-equipment",
    stats: [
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
    ],
    promo: {
      title: "Keep the RENTORA Marketplace Running Smoothly",
      cta: "Review Equipment",
      ctaHref: "/all-equipment",
    },
  },
}

const renterPool = ["John Doe", "Sarah Khan", "Ahmed Ali"]

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

function formatRentalWindow(createdAt) {
  const start = new Date(createdAt ?? "")

  if (Number.isNaN(start.getTime())) {
    return "Recently"
  }

  const end = new Date(start.getTime() + 5 * 24 * 60 * 60 * 1000)
  return `${dateFormatter.format(start)} - ${dateFormatter.format(end)}`
}

export function DashboardOverview({ user, equipment = [] }) {
  const overview = overviewByRole[user.role] ?? overviewByRole.customer
  const firstName = user.name?.trim().split(/\s+/)[0] || "there"

  const recentRentals = [...equipment]
    .sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
    .slice(0, 3)

  const handleSoon = (label) => {
    toast.add({
      title: `${label} is coming soon`,
      description: "This section is still being built.",
    })
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <section className="relative overflow-hidden rounded-2xl border border-purple-500/20">
        <Image
          src="/image/hero-excavator.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080420] via-[#0a0620]/85 to-[#0a0620]/10" />

        <div className="relative px-6 py-8 sm:px-8 sm:py-10 lg:py-12">
          <span className="inline-flex rounded-full bg-[#7c3aed]/25 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#d8b4fe]">
            {overview.eyebrow}
          </span>

          <h1 className="mt-4 max-w-lg text-[26px] leading-[1.15] font-bold text-white sm:text-[32px]">
            Welcome Back,
            <br />
            <span className="bg-gradient-to-r from-[#c084fc] to-[#8b5cf6] bg-clip-text text-transparent">
              {user.name || roleLabels[user.role] || "Rentora User"}!
            </span>
          </h1>

          <p className="mt-3 max-w-md text-[12.5px] leading-5 text-white/60">
            {overview.subtitle}
          </p>

          {overview.ctaHref ? (
            <Link
              href={overview.ctaHref}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              {overview.cta}
              <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => handleSoon(overview.cta)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              {overview.cta}
              <ArrowRight className="size-3.5" />
            </button>
          )}

          <p className="mt-4 text-[10px] text-white/30">
            Signed in as {firstName} · {user.email}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {overview.stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-purple-500/15 bg-[#0b0925] p-3.5 sm:p-4"
            >
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-lg",
                  stat.iconClass
                )}
              >
                <Icon className="size-4" />
              </span>

              <p className="mt-3 text-[11.5px] text-white/45">{stat.label}</p>

              <p className="mt-1 text-[21px] leading-none font-bold text-white sm:text-[24px]">
                {stat.value}
              </p>

              <p
                className={cn(
                  "mt-2 flex items-center gap-1 text-[10px] font-medium",
                  stat.footClass
                )}
              >
                {stat.foot}
                {stat.link ? <ArrowRight className="size-3" /> : null}
              </p>
            </div>
          )
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl border border-purple-500/15 bg-[#0b0925] p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[14.5px] font-semibold text-white">
              Recent Rentals
            </h2>

            <Link
              href="/all-equipment"
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#c4b5fd] transition hover:text-white"
            >
              View All
              <ArrowRight className="size-3" />
            </Link>
          </div>

          {recentRentals.length > 0 ? (
            <ul className="mt-3 flex flex-col">
              {recentRentals.map((item, index) => {
                const status = getStatusMeta(item.status)

                return (
                  <li
                    key={item._id ?? item.equipmentName}
                    className="flex items-center gap-3 border-t border-white/5 py-2.5 first:border-t-0 first:pt-0"
                  >
                    <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md bg-[#12142e]">
                      <Image
                        src={getEquipmentImage(item)}
                        alt={item.equipmentName ?? "Equipment"}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-medium text-white">
                        {item.equipmentName}
                      </span>
                      <span className="mt-0.5 block truncate text-[9.5px] text-white/35">
                        {item.location}
                      </span>
                    </span>

                    <span className="hidden w-24 shrink-0 truncate text-[10.5px] text-white/50 sm:block">
                      {renterPool[index % renterPool.length]}
                    </span>

                    <span className="hidden w-24 shrink-0 text-[10.5px] text-white/40 md:block">
                      {formatRentalWindow(item.createdAt)}
                    </span>

                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold",
                        status.className
                      )}
                    >
                      {status.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
              <p className="text-[12px] font-medium text-white/70">
                No rentals yet
              </p>
              <p className="mt-1 text-[10.5px] text-white/35">
                Rental activity will appear here once equipment is booked.
              </p>
            </div>
          )}
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-purple-500/25 bg-gradient-to-br from-[#7c3aed] via-[#5b21b6] to-[#2e1065] p-5">
          <Image
            src="/image/rentora-why-choose-bg.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 360px, 100vw"
            className="object-cover opacity-35 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2e1065]/80 to-transparent" />

          <div className="relative flex h-full flex-col justify-between gap-6">
            <h2 className="max-w-[230px] text-[19px] leading-6 font-bold text-white">
              {overview.promo.title}
            </h2>

            {overview.promo.ctaHref ? (
              <Link
                href={overview.promo.ctaHref}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                {overview.promo.cta}
                <ArrowRight className="size-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleSoon(overview.promo.cta)}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                {overview.promo.cta}
                <ArrowRight className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
