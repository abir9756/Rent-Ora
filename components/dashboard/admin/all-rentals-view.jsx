"use client"

import { useState } from "react"
import Link from "next/link"
import { Download, Eye } from "lucide-react"

import { cn } from "@/lib/utils"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

const RENTALS_PER_PAGE = 5

function isPaid(status) {
  const normalized = String(status ?? "").toLowerCase()

  return normalized === "paid" || normalized === "confirmed"
}

function getPaymentStatus(status) {
  const normalized = String(status ?? "").toLowerCase()

  if (normalized === "paid" || normalized === "confirmed") {
    return {
      label: normalized === "confirmed" ? "Confirmed" : "Paid",
      className: "bg-emerald-500 text-white",
    }
  }

  if (
    normalized === "failed" ||
    normalized === "expired" ||
    normalized === "cancelled" ||
    normalized === "canceled"
  ) {
    return {
      label: status,
      className: "bg-rose-500 text-white",
    }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

function getBookingStatus(status, paymentStatus) {
  const value = status || (isPaid(paymentStatus) ? "Confirmed" : "Pending")
  const normalized = String(value).toLowerCase()

  if (normalized === "active") {
    return { label: "Active", className: "bg-[#2563eb] text-white" }
  }

  if (normalized === "completed") {
    return { label: "Completed", className: "bg-[#7c3aed] text-white" }
  }

  if (normalized === "confirmed") {
    return { label: "Confirmed", className: "bg-emerald-500 text-white" }
  }

  if (normalized === "cancelled" || normalized === "canceled") {
    return { label: "Cancelled", className: "bg-rose-500 text-white" }
  }

  return {
    label: value || "Pending",
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  }
}

export function AllRentalsView({ rentals = [] }) {
  const rentalList = Array.isArray(rentals) ? rentals : []
  const [page, setPage] = useState(1)

  const totalPages = Math.max(
    1,
    Math.ceil(rentalList.length / RENTALS_PER_PAGE)
  )
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * RENTALS_PER_PAGE
  const visibleRentals = rentalList.slice(
    startIndex,
    startIndex + RENTALS_PER_PAGE
  )
  const endIndex = Math.min(startIndex + RENTALS_PER_PAGE, rentalList.length)

  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            All Rentals
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">
            Monitor all rental bookings.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          <Download className="size-3.5" />
          Export Report
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                <th className="w-12 px-4 py-3.5 font-medium">#</th>
                <th className="px-4 py-3.5 font-medium">Customer</th>
                <th className="px-4 py-3.5 font-medium">Owner</th>
                <th className="px-4 py-3.5 font-medium">Equipment</th>
                <th className="px-4 py-3.5 font-medium">Rental Duration</th>
                <th className="px-4 py-3.5 font-medium">Amount</th>
                <th className="px-4 py-3.5 font-medium">Payment Status</th>
                <th className="px-4 py-3.5 font-medium">Booking Status</th>
                <th className="px-4 py-3.5 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleRentals.length === 0 ? (
                <tr>
                  <td
                    colSpan={9}
                    className="px-4 py-10 text-center text-[11.5px] text-white/40"
                  >
                    No rentals found.
                  </td>
                </tr>
              ) : (
                visibleRentals.map((rental, index) => {
                  const payment = getPaymentStatus(rental.paymentStatus)
                  const booking = getBookingStatus(
                    rental.bookingStatus,
                    rental.paymentStatus
                  )
                  const customerName =
                    rental.customer?.name ||
                    rental.applicantName ||
                    rental.email ||
                    "Customer"

                  return (
                    <tr
                      key={rental._id ?? rental.equipmentName}
                      className="border-b border-white/5 last:border-b-0"
                    >
                      <td className="px-4 py-3.5 text-[11px] text-white/35">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <UserAvatar
                            name={customerName}
                            image={rental.customer?.image}
                            size={28}
                          />
                          <span className="min-w-0">
                            <span className="block max-w-[160px] truncate text-[11.5px] font-medium whitespace-nowrap text-white">
                              {customerName}
                            </span>
                            {rental.customer?.email || rental.email ? (
                              <span className="block max-w-[160px] truncate text-[9.5px] text-white/35">
                                {rental.customer?.email || rental.email}
                              </span>
                            ) : null}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/60">
                        {rental.ownerName || rental.owner || "—"}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="relative block h-10 w-14 shrink-0 overflow-hidden rounded-lg bg-[#12142e]">
                            <EquipmentImage
                              src={getEquipmentImage(rental)}
                              fallbackSrc={getFallbackEquipmentImage(
                                rental.category
                              )}
                              alt={rental.equipmentName || "Equipment"}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </span>
                          <span className="max-w-[150px] truncate text-[11.5px] font-medium text-white/80">
                            {rental.equipmentName ||
                              rental.equipment?.equipmentName ||
                              "—"}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="block text-[11px] font-medium whitespace-nowrap text-white/80">
                          {rental.startDate || "—"} – {rental.endDate || "—"}
                        </span>
                        <span className="mt-0.5 block text-[9.5px] text-white/35">
                          ({rental.days ?? "—"} days)
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                        {formatPrice(rental.rentalPrice ?? rental.amount ?? 0)}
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
                        <Link
                          href={`/dashboard/admin/rentals/${rental._id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-[9.5px] font-semibold text-white/70 transition hover:border-purple-500/50 hover:bg-[#7c3aed]/15 hover:text-white"
                        >
                          <Eye className="size-3" />
                          View
                        </Link>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        <AdminPagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          summary={
            rentalList.length === 0
              ? "Showing 0 of 0 rentals"
              : `Showing ${startIndex + 1}–${endIndex} of ${rentalList.length} rentals`
          }
        />
      </section>
    </div>
  )
}
