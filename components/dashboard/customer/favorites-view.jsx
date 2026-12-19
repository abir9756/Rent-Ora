"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Camera,
  Car,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  HardHat,
  Heart,
  MapPin,
  Tractor,
  Trash2,
  Zap,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { toast } from "@/components/ui/toast"
import { useFavorites } from "@/lib/favorites"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"

const PAGE_SIZE = 4

const categoryIcons = {
  "Construction Equipment": { icon: HardHat, className: "text-amber-300" },
  "Photography Equipment": { icon: Camera, className: "text-sky-300" },
  "Vehicles & Transportation": { icon: Car, className: "text-blue-300" },
  "Agriculture Equipment": { icon: Tractor, className: "text-emerald-300" },
  Electronics: { icon: Zap, className: "text-amber-300" },
}

function getAvailabilityMeta(item) {
  const quantity = Number(item.availableQuantity) || 0

  if (quantity <= 0) {
    return { label: "Unavailable", className: "bg-rose-500 text-white" }
  }

  if (quantity <= 2) {
    return {
      label: "Limited Stock",
      className: "bg-amber-400 text-[#2a1a00]",
    }
  }

  return { label: "Available", className: "bg-emerald-500 text-white" }
}

function FavoriteCard({ item, onRemove, pending = false }) {
  const status = getAvailabilityMeta(item)
  const category = getCategoryMeta(item.category)
  const categoryIcon = categoryIcons[item.category] ?? {
    icon: HardHat,
    className: "text-[#c4b5fd]",
  }
  const CategoryIcon = categoryIcon.icon
  const href = `/all-equipment/${item._id}`

  return (
    <article className="rentora-card flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/7] shrink-0 overflow-hidden bg-[#12142e]">
        <Link href={href} aria-label={`View ${item.equipmentName}`}>
          <EquipmentImage
            src={getEquipmentImage(item)}
            fallbackSrc={getFallbackEquipmentImage(item.category)}
            alt={item.equipmentName}
            fill
            sizes="(min-width: 1280px) 40vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 hover:scale-105"
          />
        </Link>

        <span
          className={cn(
            "pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold",
            status.className
          )}
        >
          <span className="size-1.5 rounded-full bg-current opacity-70" />
          {status.label}
        </span>

        <button
          type="button"
          onClick={() => onRemove(item)}
          disabled={pending}
          aria-label={`Remove ${item.equipmentName} from favorites`}
          className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-[#7c3aed] text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Heart className="size-4 fill-current" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={href}
            className="min-w-0 text-[15px] leading-5 font-semibold text-white transition hover:text-[#c4b5fd]"
          >
            {item.equipmentName}
          </Link>

          <p className="shrink-0 text-[19px] leading-none font-bold text-[#c4b5fd]">
            {formatPrice(item.rentalPrice)}
            <span className="ml-1 text-[10px] font-normal text-white/40">
              /{getRentalPeriodLabel(item.rentalType)}
            </span>
          </p>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/55">
          <CategoryIcon className={cn("size-3.5", categoryIcon.className)} />
          {category.label}
        </p>

        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/45">
          <MapPin className="size-3.5 shrink-0 text-[#c4b5fd]" />
          <span className="truncate">{item.location || "Bangladesh"}</span>
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <Link
            href={href}
            className="inline-flex min-w-[130px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-4 py-2.5 text-[11px] font-semibold text-white shadow-lg shadow-purple-950/30 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            View Details
            <ArrowRight className="size-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => onRemove(item)}
            disabled={pending}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-[11px] font-semibold text-white/70 transition hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 className="size-3.5" />
            {pending ? "Removing..." : "Remove"}
          </button>
        </div>
      </div>
    </article>
  )
}

export function FavoritesView({ equipment = [], removeFavoriteAction }) {
  const { removeFavoriteLocal } = useFavorites()
  const [items, setItems] = useState(equipment)
  const [page, setPage] = useState(1)
  const [removingIds, setRemovingIds] = useState(() => new Set())
  const [clearing, setClearing] = useState(false)

  const savedEquipment = useMemo(() => items, [items])

  const totalPages = Math.max(1, Math.ceil(savedEquipment.length / PAGE_SIZE))
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const visibleEquipment = savedEquipment.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )

  const handleRemove = async (item) => {
    const key = String(item._id)

    if (!removeFavoriteAction || removingIds.has(key) || clearing) {
      return
    }

    const previous = items
    setRemovingIds((current) => new Set(current).add(key))
    setItems((current) => current.filter((entry) => String(entry._id) !== key))

    try {
      await removeFavoriteAction(key)
      removeFavoriteLocal(key)
      toast.add({
        title: "Removed from favorites",
        description: `${item.equipmentName} is no longer saved.`,
      })
    } catch {
      setItems(previous)
      toast.add({
        title: "Could not remove favorite",
        description: "Please try again in a moment.",
      })
    } finally {
      setRemovingIds((current) => {
        const next = new Set(current)
        next.delete(key)
        return next
      })
    }
  }

  const handleClearAll = async () => {
    if (!removeFavoriteAction || clearing || savedEquipment.length === 0) {
      return
    }

    const previous = items
    setClearing(true)
    setItems([])

    try {
      const results = await Promise.allSettled(
        previous.map((item) => removeFavoriteAction(String(item._id)))
      )
      const removedItems = previous.filter(
        (_, index) => results[index]?.status === "fulfilled"
      )
      const remainingItems = previous.filter(
        (_, index) => results[index]?.status !== "fulfilled"
      )

      removedItems.forEach((item) => removeFavoriteLocal(String(item._id)))
      setItems(remainingItems)

      if (remainingItems.length > 0) {
        toast.add({
          title: "Some favorites were not removed",
          description: "Please try again in a moment.",
        })
        return
      }

      setPage(1)
      toast.add({
        title: "Favorites cleared",
        description: "All saved equipment has been removed.",
      })
    } catch {
      setItems(previous)
      toast.add({
        title: "Could not clear favorites",
        description: "Please try again in a moment.",
      })
    } finally {
      setClearing(false)
    }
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
        <div className="absolute inset-0 bg-gradient-to-t from-[#080420]/60 to-transparent" />

        <div className="relative flex min-h-[150px] items-center justify-between gap-4 px-6 py-7 sm:px-8 sm:py-9">
          <div>
            <h1 className="text-[28px] leading-tight font-bold text-white sm:text-[34px]">
              My <span className="text-[#c084fc]">Favorites</span>
            </h1>
            <p className="mt-2 max-w-md text-[12px] leading-5 text-white/55 sm:text-[12.5px]">
              Your saved equipment for quick access.
            </p>
          </div>

          <Heart
            className="mr-2 hidden size-20 shrink-0 text-[#c084fc] drop-shadow-[0_0_18px_rgba(192,132,252,0.55)] sm:block lg:mr-16"
            strokeWidth={1.1}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-purple-500/15 bg-[#0b0925] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-[14.5px] font-semibold text-white">
            <span className="grid size-7 place-items-center rounded-lg bg-[#7c3aed]/20 text-[#e9d5ff]">
              <Heart className="size-4 fill-current" />
            </span>
            Saved Equipment
            <span className="text-[12px] font-normal text-white/40">
              ({savedEquipment.length})
            </span>
          </h2>

          <button
            type="button"
            onClick={handleClearAll}
            disabled={clearing || savedEquipment.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 px-3.5 py-2 text-[11px] font-semibold text-[#d8b4fe] transition hover:bg-purple-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="size-3.5" />
            {clearing ? "Clearing..." : "Clear All"}
          </button>
        </div>

        {visibleEquipment.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {visibleEquipment.map((item) => (
              <FavoriteCard
                key={item._id}
                item={item}
                onRemove={handleRemove}
                pending={removingIds.has(String(item._id))}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
              <Heart className="size-6" />
            </span>
            <h3 className="mt-4 text-[15px] font-semibold text-white">
              No saved equipment yet
            </h3>
            <p className="mt-1.5 max-w-sm text-[11.5px] leading-5 text-white/40">
              Tap the heart on any equipment card to save it here for quick
              access.
            </p>
            <Link
              href="/all-equipment"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 py-2.5 text-[11.5px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              Browse Equipment
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}

        {savedEquipment.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            <p className="text-[11px] text-white/40">
              Showing {startIndex + 1} –{" "}
              {Math.min(startIndex + PAGE_SIZE, savedEquipment.length)} of{" "}
              {savedEquipment.length} favorites
            </p>

            {totalPages > 1 ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPage(1)}
                  disabled={currentPage === 1}
                  aria-label="First page"
                  className="grid size-8 place-items-center rounded-lg text-white/50 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronsLeft className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="grid size-8 place-items-center rounded-lg text-white/50 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft className="size-4" />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    aria-label={`Page ${pageNumber}`}
                    aria-current={
                      pageNumber === currentPage ? "page" : undefined
                    }
                    className={cn(
                      "grid size-8 place-items-center rounded-lg text-[11px] font-semibold transition",
                      pageNumber === currentPage
                        ? "bg-[#7c3aed] text-white"
                        : "text-white/50 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {pageNumber}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="grid size-8 place-items-center rounded-lg text-white/50 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setPage(totalPages)}
                  disabled={currentPage === totalPages}
                  aria-label="Last page"
                  className="grid size-8 place-items-center rounded-lg text-white/50 transition hover:bg-white/5 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronsRight className="size-4" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  )
}
