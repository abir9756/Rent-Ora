"use client"

import { useState } from "react"
import { ChevronDown, MoreVertical, SlidersHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

const EQUIPMENT_PER_PAGE = 5

function getListingStatus(status) {
  const normalized = String(status ?? "").toLowerCase()

  if (normalized === "approved" || normalized === "available") {
    return {
      label: "Approved",
      className: "bg-emerald-500 text-white",
      pending: false,
    }
  }

  if (normalized === "rejected") {
    return {
      label: "Rejected",
      className: "bg-rose-500 text-white",
      pending: false,
    }
  }

  if (normalized === "pending" || normalized === "") {
    return {
      label: "Pending",
      className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
      pending: true,
    }
  }

  return {
    label: status,
    className: "border border-amber-400/60 bg-amber-400/10 text-amber-300",
    pending: false,
  }
}

function FilterSelect({ label }) {
  return (
    <button
      type="button"
      className="inline-flex h-9 min-w-[116px] items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0d1029] px-3 text-[10.5px] font-medium text-white/70 transition hover:border-purple-500/50 hover:text-white"
    >
      {label}
      <ChevronDown className="size-3.5 text-white/40" />
    </button>
  )
}

export function AllEquipmentView({ equipment = [] }) {
  const equipmentList = Array.isArray(equipment) ? equipment : []
  const [page, setPage] = useState(1)

  const totalPages = Math.max(
    1,
    Math.ceil(equipmentList.length / EQUIPMENT_PER_PAGE)
  )
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * EQUIPMENT_PER_PAGE
  const visibleEquipment = equipmentList.slice(
    startIndex,
    startIndex + EQUIPMENT_PER_PAGE
  )
  const endIndex = Math.min(
    startIndex + EQUIPMENT_PER_PAGE,
    equipmentList.length
  )

  return (
    <div className="flex flex-col gap-4 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-[24px] leading-tight font-bold text-white sm:text-[26px]">
            All Equipment
          </h1>
          <p className="mt-1 text-[11.5px] text-white/45">
            Manage all equipment on the platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect label="All Status" />
          <FilterSelect label="All Category" />

          <button
            type="button"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-3.5 text-[10.5px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            <SlidersHorizontal className="size-3.5" />
            Filter
          </button>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925] shadow-[0_20px_60px_-45px_rgba(124,58,237,0.45)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/5 text-[10.5px] font-medium text-white/40">
                <th className="w-12 px-4 py-3.5 font-medium">#</th>
                <th className="px-4 py-3.5 font-medium">Image</th>
                <th className="px-4 py-3.5 font-medium">Name</th>
                <th className="px-4 py-3.5 font-medium">Category</th>
                <th className="px-4 py-3.5 font-medium">Rental Price</th>
                <th className="px-4 py-3.5 font-medium">Status</th>
                <th className="px-4 py-3.5 font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleEquipment.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-[11.5px] text-white/40"
                  >
                    No equipment found.
                  </td>
                </tr>
              ) : (
                visibleEquipment.map((item, index) => {
                  const category = getCategoryMeta(item.category)
                  const status = getListingStatus(item.status)

                  return (
                    <tr
                      key={item._id ?? item.equipmentName}
                      className="border-b border-white/5 last:border-b-0"
                    >
                      <td className="px-4 py-3.5 text-[11px] text-white/35">
                        {startIndex + index + 1}
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="relative block h-11 w-14 overflow-hidden rounded-lg bg-[#12142e]">
                          <EquipmentImage
                            src={getEquipmentImage(item)}
                            fallbackSrc={getFallbackEquipmentImage(
                              item.category
                            )}
                            alt={item.equipmentName || "Equipment"}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white">
                        {item.equipmentName || "—"}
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

                      <td className="px-4 py-3.5 text-[11.5px] font-semibold whitespace-nowrap text-white/80">
                        {formatPrice(item.rentalPrice)}
                        <span className="ml-1 text-[10px] font-normal text-white/35">
                          / {getRentalPeriodLabel(item.rentalType)}
                        </span>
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
                          {status.pending ? (
                            <>
                              <button
                                type="button"
                                className="rounded-md bg-emerald-500 px-2.5 py-1.5 text-[9.5px] font-semibold text-white transition hover:bg-emerald-400"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                className="rounded-md border border-rose-400/50 px-2.5 py-1.5 text-[9.5px] font-semibold text-rose-300 transition hover:bg-rose-500/10"
                              >
                                Reject
                              </button>
                            </>
                          ) : null}

                          <button
                            type="button"
                            className="rounded-md bg-[#6d28d9] px-2.5 py-1.5 text-[9.5px] font-semibold text-white transition hover:bg-[#7c3aed]"
                          >
                            Update
                          </button>

                          {!status.pending ? (
                            <button
                              type="button"
                              className="rounded-md border border-rose-400/50 px-2.5 py-1.5 text-[9.5px] font-semibold text-rose-300 transition hover:bg-rose-500/10"
                            >
                              Delete
                            </button>
                          ) : null}

                          <button
                            type="button"
                            aria-label={`More actions for ${item.equipmentName}`}
                            className="grid size-7 place-items-center rounded-md border border-white/10 text-white/45 transition hover:border-purple-500/50 hover:text-white"
                          >
                            <MoreVertical className="size-3.5" />
                          </button>
                        </div>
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
            equipmentList.length === 0
              ? "Showing 0 of 0 equipment"
              : `Showing ${startIndex + 1}–${endIndex} of ${equipmentList.length} equipment`
          }
        />
      </section>
    </div>
  )
}
