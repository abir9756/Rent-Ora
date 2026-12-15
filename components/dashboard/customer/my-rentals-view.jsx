"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Eye,
  Heart,
  MapPin,
  MoreVertical,
  PackageSearch,
  UserRound,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { useFavorites } from "@/lib/favorites"
import { DashboardPagination } from "@/components/dashboard/shared/dashboard-pagination"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

function getPaymentStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "paid" || normalized === "confirmed") {
    return {
      label: normalized === "confirmed" ? "Confirmed" : "Paid",
      className: "bg-emerald-500 text-white",
    }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

function getBookingStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "active") {
    return { label: "Active", className: "bg-[#2563eb] text-white" }
  }

  if (normalized === "completed") {
    return { label: "Completed", className: "bg-[#7c3aed] text-white" }
  }

  return {
    label: status || "confirmed",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

const customerTabs = [
  {
    key: "rentals",
    label: "My Rentals",
    href: "/dashboard/customer/rentals",
    icon: CalendarDays,
    active: true,
  },
  {
    key: "favorites",
    label: "Favorites",
    href: "/dashboard/customer/favorites",
    icon: Heart,
  },
  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: UserRound,
  },
]

const RENTALS_PER_PAGE = 5

export function MyRentalsView({ application }) {
  const rentals = Array.isArray(application) ? application : []
  const { favorites } = useFavorites()
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(rentals.length / RENTALS_PER_PAGE))
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * RENTALS_PER_PAGE
  const visibleRentals = rentals.slice(
    startIndex,
    startIndex + RENTALS_PER_PAGE
  )
  const endIndex = Math.min(startIndex + RENTALS_PER_PAGE, rentals.length)

  const counts = { rentals: rentals.length, favorites: favorites.length }
  const tabs = customerTabs.map((tab) => ({
    ...tab,
    count: counts[tab.key],
  }))

  return (
    <div className="flex flex-col gap-4 pb-6">
      <section className="relative overflow-hidden rounded-2xl border border-purple-500/25 shadow-[0_24px_70px_-40px_rgba(124,58,237,0.55)]">
        <Image
          src="/image/hero-excavator.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1100px, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#140a33] via-[#180b3c]/90 to-[#180b3c]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0624]/70 to-transparent" />
        <div className="absolute -top-16 left-1/3 size-56 rounded-full bg-[#7c3aed]/25 blur-3xl" />

        <div className="relative flex min-h-[160px] flex-col justify-center px-5 py-7 sm:px-7 sm:py-8">
          <h1 className="text-[28px] leading-tight font-bold text-white sm:text-[32px]">
            My <span className="text-[#c084fc]">Rentals</span>
          </h1>
          <p className="mt-2 max-w-md text-[12px] leading-5 text-white/55 sm:text-[12.5px]">
            Track and manage your equipment rentals in one place.
          </p>
        </div>
      </section>

      <nav className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon

          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[11.5px] font-semibold transition",
                tab.active
                  ? "bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] text-white shadow-lg shadow-purple-950/50"
                  : "border border-white/10 bg-[#0d1029] text-white/60 hover:border-purple-500/40 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "size-3.5",
                  tab.active ? "text-white" : "text-[#c4b5fd]"
                )}
              />
              {tab.label}
              {typeof tab.count === "number" ? (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold",
                    tab.active
                      ? "bg-white/20 text-white"
                      : "bg-[#7c3aed]/20 text-[#d8b4fe]"
                  )}
                >
                  {tab.count}
                </span>
              ) : null}
            </Link>
          )
        })}
      </nav>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
        {rentals.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
              <PackageSearch className="size-5" />
            </span>
            <h2 className="mt-4 text-[14px] font-semibold text-white">
              No rentals yet
            </h2>
            <p className="mt-1.5 max-w-xs text-[11.5px] leading-5 text-white/45">
              Your equipment rentals will appear here once you book something.
            </p>
            <Link
              href="/all-equipment"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 py-2.5 text-[11px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              Browse Equipment
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[980px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                    <th className="px-4 py-3.5 font-medium">Equipment</th>
                    <th className="px-4 py-3.5 font-medium">Rental Period</th>
                    <th className="px-4 py-3.5 font-medium">Booking Date</th>
                    <th className="px-4 py-3.5 font-medium">Total Amount</th>
                    <th className="px-4 py-3.5 font-medium">Payment Status</th>
                    <th className="px-4 py-3.5 font-medium">Booking Status</th>
                    <th className="px-4 py-3.5 font-medium">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleRentals.map((rental) => {
                    const payment = getPaymentStatus(rental.paymentStatus)
                    const booking = getBookingStatus(rental.bookingStatus)

                    return (
                      <tr
                        key={rental._id ?? rental.equipmentName}
                        className="border-b border-white/5 last:border-b-0"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="relative block h-12 w-[68px] shrink-0 overflow-hidden rounded-lg bg-[#12142e]">
                              <EquipmentImage
                                src={getEquipmentImage(rental)}
                                fallbackSrc={getFallbackEquipmentImage(
                                  rental.category
                                )}
                                alt={rental.equipmentName}
                                fill
                                sizes="68px"
                                className="object-cover"
                              />
                            </span>

                            <span className="min-w-0">
                              <span className="block truncate text-[11.5px] font-semibold text-white">
                                {rental.equipmentName}
                              </span>
                              <span className="mt-0.5 flex items-center gap-1 text-[9.5px] text-white/40">
                                <MapPin className="size-3 shrink-0 text-[#c4b5fd]" />
                                <span className="truncate">
                                  {rental.location}
                                </span>
                              </span>
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <span className="flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap text-white/80">
                            <CalendarDays className="size-3.5 shrink-0 text-[#c4b5fd]" />
                            {rental.startDate} – {rental.endDate}
                          </span>
                          <span className="mt-0.5 block pl-5 text-[9.5px] text-white/35">
                            ({rental.days} days)
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <span className="flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap text-white/80">
                            <CalendarDays className="size-3.5 shrink-0 text-[#c4b5fd]" />
                            {rental.appliedAt}
                          </span>
                        </td>

                        <td className="px-4 py-3.5 text-[13px] font-bold whitespace-nowrap text-[#c084fc]">
                          {formatPrice(rental.rentalPrice)}
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                              payment.className
                            )}
                          >
                            {payment.label}
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                              booking.className
                            )}
                          >
                            {booking.label}
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <Link
                              href={`/dashboard/customer/rentals/${rental._id}`}
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[9.5px] font-semibold text-white/70 transition hover:border-purple-500/50 hover:bg-[#7c3aed]/15 hover:text-white"
                            >
                              <Eye className="size-3" />
                              View
                            </Link>
                            <button
                              type="button"
                              aria-label={`More actions for ${rental.equipmentName}`}
                              className="grid size-7 place-items-center rounded-full border border-white/15 text-white/55 transition hover:border-purple-500/50 hover:bg-[#7c3aed]/15 hover:text-white"
                            >
                              <MoreVertical className="size-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-white/5 md:hidden">
              {visibleRentals.map((rental) => {
                const payment = getPaymentStatus(rental.paymentStatus)
                const booking = getBookingStatus(rental.bookingStatus)

                return (
                  <article
                    key={rental._id ?? rental.equipmentName}
                    className="flex flex-col gap-3 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="relative block h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[#12142e]">
                        <EquipmentImage
                          src={getEquipmentImage(rental)}
                          fallbackSrc={getFallbackEquipmentImage(
                            rental.category
                          )}
                          alt={rental.equipmentName}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-semibold text-white">
                          {rental.equipmentName}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[10px] text-white/40">
                          <MapPin className="size-3 shrink-0 text-[#c4b5fd]" />
                          <span className="truncate">
                            {rental.location || "Bangladesh"}
                          </span>
                        </p>
                        <p className="mt-1 text-[13px] font-bold text-[#c084fc]">
                          {formatPrice(rental.rentalPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="min-w-0 rounded-lg border border-white/5 bg-[#0d1029] px-2.5 py-2">
                        <span className="block text-[9px] text-white/35">
                          Rental Period
                        </span>
                        <span className="mt-0.5 block text-[10px] font-medium text-white/80">
                          {rental.startDate || "—"} – {rental.endDate || "—"}
                        </span>
                        {rental.days ? (
                          <span className="block text-[9px] text-white/35">
                            ({rental.days} days)
                          </span>
                        ) : null}
                      </div>

                      <div className="min-w-0 rounded-lg border border-white/5 bg-[#0d1029] px-2.5 py-2">
                        <span className="block text-[9px] text-white/35">
                          Booking Date
                        </span>
                        <span className="mt-0.5 block truncate text-[10px] font-medium text-white/80">
                          {rental.appliedAt || "—"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                          payment.className
                        )}
                      >
                        {payment.label}
                      </span>
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                          booking.className
                        )}
                      >
                        {booking.label}
                      </span>

                      <Link
                        href={`/dashboard/customer/rentals/${rental._id}`}
                        className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[9.5px] font-semibold text-white/70 transition hover:border-purple-500/50 hover:bg-[#7c3aed]/15 hover:text-white"
                      >
                        <Eye className="size-3" />
                        View
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </>
        )}

        <DashboardPagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          summary={
            rentals.length === 0
              ? "No rentals found"
              : `Showing ${startIndex + 1} – ${endIndex} of ${rentals.length} rentals`
          }
        />
      </section>
    </div>
  )
}
