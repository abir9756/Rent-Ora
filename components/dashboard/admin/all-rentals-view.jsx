"use client"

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

const rentals = [
  {
    _id: "admin-rental-1",
    customer: {
      name: "Abir Hasan",
      image:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    owner: "Tech Solutions",
    equipment: {
      equipmentName: "Excavator X200",
      category: "Construction Equipment",
    },
    startDate: "Dec 10",
    endDate: "15, 2025",
    days: 5,
    amount: 600,
    paymentStatus: "Paid",
    bookingStatus: "Active",
  },
  {
    _id: "admin-rental-2",
    customer: {
      name: "Sarah Ahmed",
      image:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    owner: "BuildPro",
    equipment: {
      equipmentName: "Mercedes Benz Truck",
      category: "Vehicles & Transportation",
    },
    startDate: "Dec 12",
    endDate: "18, 2025",
    days: 6,
    amount: 480,
    paymentStatus: "Pending",
    bookingStatus: "Pending",
  },
  {
    _id: "admin-rental-3",
    customer: {
      name: "Rakib Hossain",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    owner: "AgriCenter",
    equipment: {
      equipmentName: "John Deere Tractor",
      category: "Agriculture Equipment",
    },
    startDate: "Dec 13",
    endDate: "17, 2025",
    days: 4,
    amount: 280,
    paymentStatus: "Paid",
    bookingStatus: "Completed",
  },
  {
    _id: "admin-rental-4",
    customer: {
      name: "Nusrat Jahan",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    owner: "ProEquip",
    equipment: {
      equipmentName: "Isuzu Truck",
      category: "Vehicles & Transportation",
    },
    startDate: "Dec 14",
    endDate: "18, 2025",
    days: 2,
    amount: 200,
    paymentStatus: "Paid",
    bookingStatus: "Active",
  },
  {
    _id: "admin-rental-5",
    customer: {
      name: "Tanvir Islam",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80",
    },
    owner: "Tech Solutions",
    equipment: {
      equipmentName: "Honda Generator",
      category: "Electronics",
    },
    startDate: "Dec 15",
    endDate: "20, 2025",
    days: 5,
    amount: 300,
    paymentStatus: "Failed",
    bookingStatus: "Cancelled",
  },
]

const paymentStyles = {
  Paid: "bg-emerald-500 text-white",
  Pending: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  Failed: "bg-rose-500 text-white",
}

const bookingStyles = {
  Active: "bg-[#2563eb] text-white",
  Pending: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
  Completed: "bg-[#7c3aed] text-white",
  Cancelled: "bg-rose-500 text-white",
}

export function AllRentalsView() {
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
              {rentals.map((rental, index) => (
                <tr
                  key={rental._id}
                  className="border-b border-white/5 last:border-b-0"
                >
                  <td className="px-4 py-3.5 text-[11px] text-white/35">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <UserAvatar
                        name={rental.customer.name}
                        image={rental.customer.image}
                        size={28}
                      />
                      <span className="text-[11.5px] font-medium whitespace-nowrap text-white">
                        {rental.customer.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-[11px] whitespace-nowrap text-white/60">
                    {rental.owner}
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="relative block h-10 w-14 overflow-hidden rounded-lg bg-[#12142e]">
                      <EquipmentImage
                        src={getEquipmentImage(rental.equipment)}
                        fallbackSrc={getFallbackEquipmentImage(
                          rental.equipment.category
                        )}
                        alt={rental.equipment.equipmentName}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="block text-[11px] font-medium whitespace-nowrap text-white/80">
                      {rental.startDate} – {rental.endDate}
                    </span>
                    <span className="mt-0.5 block text-[9.5px] text-white/35">
                      ({rental.days} days)
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                    {formatPrice(rental.amount)}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                        paymentStyles[rental.paymentStatus]
                      )}
                    >
                      {rental.paymentStatus}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                        bookingStyles[rental.bookingStatus]
                      )}
                    >
                      {rental.bookingStatus}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-[9.5px] font-semibold text-white/70 transition hover:border-purple-500/50 hover:bg-[#7c3aed]/15 hover:text-white"
                    >
                      <Eye className="size-3" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AdminPagination
          summary="Showing 1–5 of 1,328 rentals"
          pages={[1, 2, 3, "…", 100]}
          current={1}
        />
      </section>
    </div>
  )
}
