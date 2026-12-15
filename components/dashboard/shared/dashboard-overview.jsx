"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { roleLabels } from "@/lib/dashboard-routes"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  getEquipmentImage,
  getFallbackEquipmentImage,
  getStatusMeta,
} from "@/components/all-equipment/equipment-utils"

const renterPool = ["John Doe", "Sarah Khan", "Ahmed Ali"]

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

function getRentalDate(item) {
  const value = item?.paidAt ?? item?.appliedAt ?? item?.createdAt
  const time = new Date(value ?? "").getTime()

  return Number.isNaN(time) ? 0 : time
}

function formatRentalWindow(item) {
  if (item?.startDate) {
    const start = new Date(item.startDate)
    const end = new Date(item.endDate ?? item.startDate)

    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
      return `${dateFormatter.format(start)} - ${dateFormatter.format(end)}`
    }
  }

  const time = getRentalDate(item)

  if (!time) {
    return "Recently"
  }

  const start = new Date(time)
  const end = new Date(time + 5 * 24 * 60 * 60 * 1000)
  return `${dateFormatter.format(start)} - ${dateFormatter.format(end)}`
}

export function DashboardOverview({
  user,
  equipment = [],
  eyebrow,
  subtitle,
  cta = {},
  stats = [],
  promo = {},
  recentHref = "/all-equipment",
  showRenter = true,
}) {
  const firstName = user.name?.trim().split(/\s+/)[0] || "there"

  const recentRentals = [...equipment]
    .sort((a, b) => getRentalDate(b) - getRentalDate(a))
    .slice(0, 3)

  const handleSoon = (label) => {
    toast.add({
      title: `${label} is coming soon`,
      description: "This section is still being built.",
    })
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <section className="relative overflow-hidden rounded-2xl border border-purple-500/25 shadow-[0_30px_90px_-55px_rgba(124,58,237,0.7)]">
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
            {eyebrow}
          </span>

          <h1 className="mt-4 max-w-lg text-[26px] leading-[1.15] font-bold text-white sm:text-[32px]">
            Welcome Back,
            <br />
            <span className="bg-gradient-to-r from-[#c084fc] to-[#8b5cf6] bg-clip-text text-transparent">
              {user.name || roleLabels[user.role] || "Rentora User"}!
            </span>
          </h1>

          <p className="mt-3 max-w-md text-[12.5px] leading-5 text-white/60">
            {subtitle}
          </p>

          {cta.href ? (
            <Link
              href={cta.href}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              {cta.label}
              <ArrowRight className="size-3.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => handleSoon(cta.label)}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              {cta.label}
              <ArrowRight className="size-3.5" />
            </button>
          )}

          <p className="mt-4 text-[10px] break-words text-white/30">
            Signed in as {firstName} · {user.email}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          const Wrapper = stat.href ? Link : "div"

          return (
            <Wrapper
              key={stat.label}
              {...(stat.href ? { href: stat.href } : {})}
              className={cn(
                "min-w-0 rounded-2xl border border-purple-500/20 bg-[#0b0925]/95 p-3.5 shadow-[0_18px_50px_-40px_rgba(124,58,237,0.6)] sm:p-4",
                stat.href &&
                  "block transition hover:border-purple-500/45 hover:bg-[#0f0b31]"
              )}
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

              <p className="mt-1 text-[19px] leading-none font-bold break-words text-white sm:text-[24px]">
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
            </Wrapper>
          )
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
        <div className="rounded-2xl border border-purple-500/20 bg-[#0b0925]/95 p-4 shadow-[0_18px_50px_-40px_rgba(124,58,237,0.6)]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[14.5px] font-semibold text-white">
              Recent Rentals
            </h2>

            <Link
              href={recentHref}
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#c4b5fd] transition hover:text-white"
            >
              View All
              <ArrowRight className="size-3" />
            </Link>
          </div>

          {recentRentals.length > 0 ? (
            <ul className="mt-3 flex flex-col">
              {recentRentals.map((item, index) => {
                const status = getStatusMeta(
                  item.bookingStatus ?? item.status ?? item.paymentStatus
                )

                return (
                  <li
                    key={item._id ?? item.equipmentName}
                    className="flex items-center gap-3 border-t border-white/5 py-2.5 first:border-t-0 first:pt-0"
                  >
                    <span className="relative h-10 w-14 shrink-0 overflow-hidden rounded-md bg-[#12142e]">
                      <EquipmentImage
                        src={getEquipmentImage(item)}
                        fallbackSrc={getFallbackEquipmentImage(item.category)}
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

                    {showRenter ? (
                      <span className="hidden w-24 shrink-0 truncate text-[10.5px] text-white/50 sm:block">
                        {item.applicantName ||
                          item.customer?.name ||
                          item.renterName ||
                          renterPool[index % renterPool.length]}
                      </span>
                    ) : null}

                    <span className="hidden w-24 shrink-0 text-[10.5px] text-white/40 md:block">
                      {formatRentalWindow(item)}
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
              {promo.title}
            </h2>

            {promo.href ? (
              <Link
                href={promo.href}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                {promo.cta}
                <ArrowRight className="size-3.5" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => handleSoon(promo.cta)}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur transition hover:bg-white/25"
              >
                {promo.cta}
                <ArrowRight className="size-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
