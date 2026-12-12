"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { DashboardPagination } from "@/components/dashboard/shared/dashboard-pagination"
import { UserAvatar } from "@/components/dashboard/shared/user-avatar"
import { formatPrice } from "@/components/all-equipment/equipment-utils"

const sampleRentals = [
  {
    _id: "demo-rental-1",
    customer: {
      name: "John Doe",
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    equipment: "Caterpillar 320 Excavator",
    startDate: "Dec 15",
    endDate: "Dec 20",
    days: 5,
    quantity: 1,
    amount: 42500,
    paymentStatus: "Paid",
    bookingStatus: "Active",
  },
  {
    _id: "demo-rental-2",
    customer: {
      name: "Sarah Khan",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    equipment: "Mercedes Benz Truck",
    startDate: "Dec 14",
    endDate: "Dec 18",
    days: 5,
    quantity: 2,
    amount: 48000,
    paymentStatus: "Paid",
    bookingStatus: "Completed",
  },
  {
    _id: "demo-rental-3",
    customer: {
      name: "Ahmed Ali",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    equipment: "Honda Generator",
    startDate: "Dec 13",
    endDate: "Dec 16",
    days: 3,
    quantity: 1,
    amount: 4500,
    paymentStatus: "Pending",
    bookingStatus: "Pending",
  },
]

const filterOptions = ["All Rentals", "Active", "Completed", "Pending"]

function getPaymentStatus(status) {
  if ((status ?? "").toLowerCase() === "paid") {
    return { label: "Paid", className: "bg-emerald-500 text-white" }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/50 bg-amber-400/10 text-amber-300",
  }
}

function getBookingStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "active") {
    return { label: "Active", className: "bg-[#2563eb] text-white" }
  }

  if (normalized === "completed") {
    return { label: "Completed", className: "bg-emerald-500 text-white" }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/50 bg-amber-400/10 text-amber-300",
  }
}

export function MyEquipmentRentalView({ rentals = sampleRentals }) {
  const [filterOpen, setFilterOpen] = useState(false)
  const [filter, setFilter] = useState("All Rentals")

  const visibleRentals =
    filter === "All Rentals"
      ? rentals
      : rentals.filter((rental) => rental.bookingStatus === filter)

  const handleFilter = (option) => {
    setFilter(option)
    setFilterOpen(false)

    if (option !== "All Rentals") {
      toast.add({
        title: `Showing ${option.toLowerCase()} rentals`,
        description: "The filter is applied to this page.",
      })
    }
  }

  return (
    <div className="flex flex-col gap-4 pb-6">
      <nav className="flex items-center gap-1.5 text-[10.5px] text-white/35">
        <Link
          href="/dashboard/owner"
          className="transition hover:text-white/70"
        >
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-[#c4b5fd]">My Equipment Rental</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            My Equipment Rental
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">
            Track all rental bookings for your equipment.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setFilterOpen((value) => !value)}
            aria-expanded={filterOpen}
            className="inline-flex h-10 min-w-[128px] items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0d1029] px-3.5 text-[11px] font-medium text-white/80 transition hover:border-purple-500/50 hover:text-white"
          >
            {filter}
            <ChevronDown
              className={cn(
                "size-3.5 text-white/45 transition",
                filterOpen && "rotate-180"
              )}
            />
          </button>

          {filterOpen ? (
            <>
              <button
                type="button"
                aria-hidden="true"
                tabIndex={-1}
                onClick={() => setFilterOpen(false)}
                className="fixed inset-0 z-40 cursor-default"
              />

              <div className="absolute top-full right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#0d0b24] p-1.5 shadow-2xl shadow-black/50">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleFilter(option)}
                    className={cn(
                      "flex w-full items-center rounded-lg px-3 py-2 text-left text-[11.5px] transition",
                      option === filter
                        ? "bg-[#7c3aed]/20 text-[#d8b4fe]"
                        : "text-white/65 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                <th className="px-4 py-3.5 font-medium">Customer</th>
                <th className="px-4 py-3.5 font-medium">Equipment</th>
                <th className="px-4 py-3.5 font-medium">Rental Duration</th>
                <th className="px-4 py-3.5 font-medium">Quantity</th>
                <th className="px-4 py-3.5 font-medium">Booking Amount</th>
                <th className="px-4 py-3.5 font-medium">Payment Status</th>
                <th className="px-4 py-3.5 font-medium">Booking Status</th>
              </tr>
            </thead>

            <tbody>
              {visibleRentals.map((rental) => {
                const payment = getPaymentStatus(rental.paymentStatus)
                const booking = getBookingStatus(rental.bookingStatus)

                return (
                  <tr
                    key={rental._id ?? rental.equipment}
                    className="border-b border-white/5 last:border-b-0"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <UserAvatar
                          name={rental.customer.name}
                          image={rental.customer.image}
                          size={30}
                        />
                        <span className="text-[11.5px] font-medium whitespace-nowrap text-white">
                          {rental.customer.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-[11.5px] whitespace-nowrap text-white/80">
                      {rental.equipment}
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="block text-[11px] font-medium whitespace-nowrap text-white/80">
                        {rental.startDate} - {rental.endDate}
                      </span>
                      <span className="mt-0.5 block text-[9.5px] text-white/35">
                        ({rental.days} days)
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-[11.5px] text-white/70">
                      {rental.quantity}
                    </td>

                    <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                      {formatPrice(rental.amount)}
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
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <DashboardPagination
          page={1}
          totalPages={1}
          summary={`Showing 1 – ${visibleRentals.length} of ${visibleRentals.length} rentals`}
        />
      </section>
    </div>
  )
}
