"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpDown,
  ChevronRight,
  Eye,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { toast } from "@/components/ui/toast"
import { DashboardPagination } from "@/components/dashboard/shared/dashboard-pagination"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

const sampleEquipment = [
  {
    _id: "demo-excavator",
    equipmentName: "Caterpillar 320 Excavator",
    category: "Construction Equipment",
    rentalPrice: 8500,
    availableQuantity: 5,
    status: "Pending",
  },
  {
    _id: "demo-truck",
    equipmentName: "Mercedes Benz Truck",
    category: "Vehicles & Transportation",
    rentalPrice: 6000,
    availableQuantity: 3,
    status: "Approved",
  },
  {
    _id: "demo-generator",
    equipmentName: "Honda Generator",
    category: "Electronics",
    rentalPrice: 1500,
    availableQuantity: 10,
    status: "Pending",
  },
]

function getListingStatus(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "approved" || normalized === "available") {
    return {
      label: "Approved",
      className: "bg-emerald-500 text-white",
    }
  }

  if (normalized === "rejected") {
    return {
      label: "Rejected",
      className: "border border-rose-400/50 bg-rose-500/10 text-rose-300",
    }
  }

  return {
    label: status || "Pending",
    className: "border border-amber-400/50 bg-amber-400/10 text-amber-300",
  }
}

function ActionButton({ icon: Icon, label, className, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[9.5px] font-semibold transition",
        className
      )}
    >
      <Icon className="size-3" />
      {label}
    </button>
  )
}

export function MyEquipmentView({ equipment = sampleEquipment }) {
  const handleAction = (label, item) => {
    toast.add({
      title: `${label} is not connected yet`,
      description: `${label} for ${item.equipmentName} will be wired up soon.`,
    })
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
        <span className="text-[#c4b5fd]">My Equipment</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            My Equipment
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">
            Manage your added equipment.
          </p>
        </div>

        <Link
          href="/dashboard/owner/new"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          <Plus className="size-4" />
          Add Equipment
        </Link>
      </div>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                <th className="px-4 py-3.5 font-medium">Image</th>
                <th className="px-4 py-3.5 font-medium">
                  <span className="inline-flex items-center gap-1">
                    Name
                    <ArrowUpDown className="size-3 text-white/30" />
                  </span>
                </th>
                <th className="px-4 py-3.5 font-medium">Category</th>
                <th className="px-4 py-3.5 font-medium">Rental Price</th>
                <th className="px-4 py-3.5 font-medium">Available Qty</th>
                <th className="px-4 py-3.5 font-medium">
                  <span className="inline-flex items-center gap-1">
                    Status
                    <ArrowUpDown className="size-3 text-white/30" />
                  </span>
                </th>
                <th className="px-4 py-3.5 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {equipment.map((item) => {
                const category = getCategoryMeta(item.category)
                const status = getListingStatus(item.status)

                return (
                  <tr
                    key={item._id ?? item.equipmentName}
                    className="border-b border-white/5 last:border-b-0"
                  >
                    <td className="px-4 py-3.5">
                      <span className="relative block h-11 w-16 overflow-hidden rounded-lg bg-[#12142e]">
                        <Image
                          src={getEquipmentImage(item)}
                          alt={item.equipmentName}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="block text-[12px] font-semibold text-white">
                        {item.equipmentName}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                          category.className
                        )}
                      >
                        {category.label}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-[11.5px] font-medium text-white/80">
                      {formatPrice(item.rentalPrice)}
                      <span className="ml-1 text-[10px] font-normal text-white/35">
                        / day
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-[11.5px] text-white/70">
                      {item.availableQuantity}
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-1 text-[9.5px] font-semibold",
                          status.className
                        )}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <ActionButton
                          icon={Eye}
                          label="View"
                          onClick={() => handleAction("View", item)}
                          className="bg-[#7c3aed]/20 text-[#c4b5fd] hover:bg-[#7c3aed]/35 hover:text-white"
                        />
                        <ActionButton
                          icon={Pencil}
                          label="Update"
                          onClick={() => handleAction("Update", item)}
                          className="bg-sky-500/15 text-sky-300 hover:bg-sky-500/25"
                        />
                        <ActionButton
                          icon={Trash2}
                          label="Delete"
                          onClick={() => handleAction("Delete", item)}
                          className="bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                        />
                      </div>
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
          summary={`Showing 1 – ${equipment.length} of ${equipment.length} equipment`}
        />
      </section>
    </div>
  )
}
