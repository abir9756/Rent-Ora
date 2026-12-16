"use client"

import { useState } from "react"
import { Menu } from "@base-ui/react/menu"
import {
  ChevronDown,
  MoreVertical,
  SlidersHorizontal,
  Trash2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { AdminPagination } from "@/components/dashboard/admin/admin-pagination"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"
import { deleteEquipment, updateEquipment } from "@/lib/action/allEquipment"

const EQUIPMENT_PER_PAGE = 5
const STATUS_OPTIONS = ["Pending", "Approved", "Rejected"]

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

function getStatusValue(status) {
  const normalized = String(status ?? "").toLowerCase()

  if (normalized === "approved" || normalized === "available") {
    return "Approved"
  }

  if (normalized === "rejected") {
    return "Rejected"
  }

  return "Pending"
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

export function AllEquipmentView({ equipment }) {
  const [equipmentList, setEquipmentList] = useState(() =>
    Array.isArray(equipment) ? equipment : []
  )
  const [page, setPage] = useState(1)
  const [updatingId, setUpdatingId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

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

  const handleStatusChange = async (item, nextStatus) => {
    const equipmentId = item?._id || item?.id

    if (!equipmentId) {
      toast.add({
        title: "Update failed",
        description:
          "This equipment is missing an id, so its status cannot be changed.",
        type: "error",
      })
      return
    }

    if (updatingId) return

    setUpdatingId(equipmentId)

    try {
      await updateEquipment(equipmentId, { status: nextStatus })

      setEquipmentList((current) =>
        current.map((entry) =>
          (entry._id || entry.id) === equipmentId
            ? { ...entry, status: nextStatus }
            : entry
        )
      )

      toast.add({
        title: "Status updated",
        description: `${item.equipmentName || "Equipment"} is now ${nextStatus}.`,
        type: "success",
      })
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while updating the status.",
        type: "error",
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async () => {
    const equipmentId = deleteTarget?._id || deleteTarget?.id

    if (!equipmentId || deleting) return

    setDeleting(true)

    try {
      await deleteEquipment(equipmentId)

      setEquipmentList((current) =>
        current.filter((entry) => (entry._id || entry.id) !== equipmentId)
      )

      toast.add({
        title: "Equipment deleted",
        description: `${deleteTarget.equipmentName || "The equipment"} has been permanently deleted.`,
        type: "success",
      })

      setDeleteTarget(null)
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong while deleting the equipment.",
        type: "error",
      })
    } finally {
      setDeleting(false)
    }
  }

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
                  const equipmentId = item._id || item.id
                  const isUpdating = updatingId === equipmentId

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
                                onClick={() =>
                                  handleStatusChange(item, "Approved")
                                }
                                disabled={isUpdating}
                                className="rounded-md bg-emerald-500 px-2.5 py-1.5 text-[9.5px] font-semibold text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(item, "Rejected")
                                }
                                disabled={isUpdating}
                                className="rounded-md border border-rose-400/50 px-2.5 py-1.5 text-[9.5px] font-semibold text-rose-300 transition hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                Reject
                              </button>
                            </>
                          ) : null}

                          <select
                            aria-label={`Change status for ${item.equipmentName || "equipment"}`}
                            value={getStatusValue(item.status)}
                            onChange={(event) =>
                              handleStatusChange(item, event.target.value)
                            }
                            disabled={isUpdating}
                            className="h-[26px] cursor-pointer rounded-md border border-white/10 bg-[#0d1029] px-1.5 text-[9.5px] font-semibold text-white/70 transition outline-none hover:border-purple-500/50 focus:border-purple-500/60 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {STATUS_OPTIONS.map((option) => (
                              <option
                                key={option}
                                value={option}
                                className="bg-[#0d1029] text-white"
                              >
                                {option}
                              </option>
                            ))}
                          </select>

                          <Menu.Root>
                            <Menu.Trigger
                              aria-label={`More actions for ${item.equipmentName || "equipment"}`}
                              className="grid size-7 place-items-center rounded-md border border-white/10 text-white/45 transition outline-none hover:border-purple-500/50 hover:text-white data-popup-open:border-purple-500/50 data-popup-open:text-white"
                            >
                              <MoreVertical className="size-3.5" />
                            </Menu.Trigger>

                            <Menu.Portal>
                              <Menu.Positioner
                                sideOffset={8}
                                align="end"
                                className="z-50"
                              >
                                <Menu.Popup className="min-w-40 rounded-lg border border-white/10 bg-[#12142e] p-1 shadow-xl shadow-black/40 outline-none">
                                  <Menu.Item
                                    onClick={() => setDeleteTarget(item)}
                                    disabled={isUpdating || deleting}
                                    className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-[10.5px] font-semibold text-rose-300 outline-none select-none data-highlighted:bg-rose-500/10 data-disabled:cursor-not-allowed data-disabled:opacity-50"
                                  >
                                    <Trash2 className="size-3.5" />
                                    Delete equipment
                                  </Menu.Item>
                                </Menu.Popup>
                              </Menu.Positioner>
                            </Menu.Portal>
                          </Menu.Root>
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

      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open && !deleting) {
            setDeleteTarget(null)
          }
        }}
      >
        <DialogContent
          showCloseButton={false}
          className="gap-0 border border-purple-500/25 bg-[#0b0925] p-0 text-white ring-0 sm:max-w-md"
        >
          <DialogHeader className="border-b border-white/5 px-4 py-4 sm:px-5">
            <DialogTitle className="text-[16px] font-semibold text-white">
              Delete equipment?
            </DialogTitle>
            <DialogDescription className="text-[11.5px] text-white/45">
              {deleteTarget?.equipmentName || "This equipment"} will be
              permanently removed from the platform. This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-end gap-2 px-4 py-4 sm:px-5">
            <DialogClose
              disabled={deleting}
              className="rounded-md border border-white/10 px-3 py-2 text-[10.5px] font-semibold text-white/70 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </DialogClose>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-md bg-rose-500 px-3 py-2 text-[10.5px] font-semibold text-white transition hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
