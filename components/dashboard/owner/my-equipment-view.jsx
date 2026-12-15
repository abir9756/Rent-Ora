"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ArrowUpDown,
  ChevronRight,
  Eye,
  Pencil,
  Plus,
  Trash2,
  RefreshCw,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { toast } from "@/components/ui/toast"
import { DashboardPagination } from "@/components/dashboard/shared/dashboard-pagination"
import { UpdateEquipmentDialog } from "@/components/dashboard/owner/update-equipment-dialog"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"
import { getEquipmentByEmail } from "@/lib/api/allEquipment"
import { authClient } from "@/lib/auth-client"
import { deleteEquipment } from "@/lib/action/allEquipment"
import { useRouter } from "next/navigation"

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

function ActionButton({ icon: Icon, label, className, onClick, href }) {
  const classes = cn(
    "inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[9.5px] font-semibold transition",
    className
  )

  const content = (
    <>
      <Icon className="size-3" />
      {label}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  )
}

const EQUIPMENT_PER_PAGE = 5

export function MyEquipmentView() {
  // Authentication
  const { data: session, isPending: sessionLoading } = authClient.useSession()

  // Equipment state
  const [equipment, setEquipment] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [page, setPage] = useState(1)

  // Update dialog state
  const [updateOpen, setUpdateOpen] = useState(false)
  const [updateKey, setUpdateKey] = useState(0)
  const [selectedEquipment, setSelectedEquipment] = useState(null)

  //delete dialog
  const [deleting, setDeleting] = useState(false)
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const email = session?.user?.email

  // Fetch equipment after session is available
  useEffect(() => {
    if (sessionLoading) return

    let isMounted = true

    const fetchEquipment = async () => {
      if (!email) {
        if (isMounted) {
          setEquipment([])
          setLoading(false)
        }
        return
      }

      try {
        setLoading(true)
        setError("")

        const result = await getEquipmentByEmail(email)

        // Support common API response structures
        let equipmentList = []

        if (Array.isArray(result)) {
          equipmentList = result
        } else if (Array.isArray(result?.equipment)) {
          equipmentList = result.equipment
        } else if (Array.isArray(result?.data)) {
          equipmentList = result.data
        } else if (Array.isArray(result?.data?.equipment)) {
          equipmentList = result.data.equipment
        } else {
          throw new Error("Invalid API response. Expected an equipment array.")
        }

        if (isMounted) {
          setEquipment(equipmentList)
        }
      } catch (err) {
        console.error("Equipment fetching error:", err)

        if (isMounted) {
          setError(err.message || "Failed to load equipment.")
          setEquipment([])
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchEquipment()

    return () => {
      isMounted = false
    }
  }, [email, sessionLoading])

  // Actions
  const handleUpdate = (item) => {
    setSelectedEquipment(item)
    setUpdateKey((key) => key + 1)
    setUpdateOpen(true)
  }

  const handleDelete = async (equipment) => {
    setDeleting(true)

    try {
      await deleteEquipment(equipment)

      setOpen(false)

      toast.add({
        title: "Equipment deleted",
        description: "The equipment has been permanently deleted.",
        type: "success",
      })

      router.refresh()
      router.push("/dashboard/owner/equipment")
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

  // Loading state
  if (sessionLoading || loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-white/50">
          <RefreshCw className="size-5 animate-spin text-purple-400" />
          Loading your equipment...
        </div>
      </div>
    )
  }

  const totalPages = Math.max(
    1,
    Math.ceil(equipment.length / EQUIPMENT_PER_PAGE)
  )
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * EQUIPMENT_PER_PAGE
  const visibleEquipment = equipment.slice(
    startIndex,
    startIndex + EQUIPMENT_PER_PAGE
  )
  const endIndex = Math.min(startIndex + EQUIPMENT_PER_PAGE, equipment.length)

  // Main UI
  return (
    <div className="flex flex-col gap-4 pb-6">
      {/* Breadcrumb */}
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

      {/* Header */}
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

      {/* Equipment Table */}
      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0925]">
        {error ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm font-semibold text-rose-400">
              Failed to load equipment
            </p>

            <p className="max-w-md text-xs text-white/45">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-purple-500"
            >
              <RefreshCw className="size-3" />
              Try Again
            </button>
          </div>
        ) : equipment.length === 0 ? (
          // Empty state
          <div className="flex min-h-[280px] flex-col items-center justify-center p-6 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10">
              <Plus className="size-6 text-purple-400" />
            </div>

            <h3 className="text-base font-semibold text-white">
              No equipment found
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/45">
              You haven&apos;t added any equipment yet. Start listing your
              equipment to manage your rentals.
            </p>

            <Link
              href="/dashboard/owner/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-purple-500"
            >
              <Plus className="size-4" />
              Add Your First Equipment
            </Link>
          </div>
        ) : (
          <>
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
                  {visibleEquipment.map((item) => {
                    const category = getCategoryMeta(item.category)
                    const status = getListingStatus(item.status)

                    return (
                      <tr
                        key={item._id ?? item.equipmentName}
                        className="border-b border-white/5 last:border-b-0"
                      >
                        {/* Image */}
                        <td className="px-4 py-3.5">
                          <span className="relative block h-11 w-16 overflow-hidden rounded-lg bg-[#12142e]">
                            <EquipmentImage
                              src={getEquipmentImage(item)}
                              fallbackSrc={getFallbackEquipmentImage(
                                item.category
                              )}
                              alt={item.equipmentName || "Equipment"}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </span>
                        </td>

                        {/* Name */}
                        <td className="px-4 py-3.5">
                          <span className="block text-[12px] font-semibold text-white">
                            {item.equipmentName}
                          </span>
                        </td>

                        {/* Category */}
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

                        {/* Price */}
                        <td className="px-4 py-3.5 text-[11.5px] font-medium text-white/80">
                          {formatPrice(item.rentalPrice)}

                          <span className="ml-1 text-[10px] font-normal text-white/35">
                            / {getRentalPeriodLabel(item.rentalType)}
                          </span>
                        </td>

                        {/* Quantity */}
                        <td className="px-4 py-3.5 text-[11.5px] text-white/70">
                          {item.availableQuantity}
                        </td>

                        {/* Status */}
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

                        {/* Actions */}
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-1.5">
                            <ActionButton
                              icon={Eye}
                              label="View"
                              href={`/dashboard/owner/equipment/${item._id}`}
                              className="bg-[#7c3aed]/20 text-[#c4b5fd] hover:bg-[#7c3aed]/35 hover:text-white"
                            />

                            <ActionButton
                              icon={Pencil}
                              label="Update"
                              onClick={() => handleUpdate(item)}
                              className="bg-sky-500/15 text-sky-300 hover:bg-sky-500/25"
                            />

                            <ActionButton
                              icon={Trash2}
                              label="Delete"
                              onClick={() => handleDelete(item._id)}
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

            {/* Pagination */}
            <DashboardPagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
              summary={`Showing ${startIndex + 1} – ${endIndex} of ${equipment.length} equipment`}
            />
          </>
        )}
      </section>

      <UpdateEquipmentDialog
        key={updateKey}
        open={updateOpen}
        onOpenChange={setUpdateOpen}
        equipment={selectedEquipment}
      />
    </div>
  )
}
