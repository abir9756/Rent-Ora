"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Heart, MapPin, Star } from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { authClient } from "@/lib/auth-client"
import { useFavorites } from "@/lib/favorites"
import { toast } from "@/components/ui/toast"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
  getRating,
  getStatusMeta,
} from "@/components/all-equipment/equipment-utils"

export function EquipmentListingCard({ item, view = "grid" }) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const { ready, isFavorite, toggleFavorite } = useFavorites()
  const [saving, setSaving] = useState(false)
  const saved = ready && isFavorite(item._id)
  const category = getCategoryMeta(item.category)
  const status = getStatusMeta(item.status)
  const rating = getRating(item)
  const isList = view === "list"
  const image = getEquipmentImage(item)

  const handleFavoriteClick = async (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (saving) {
      return
    }

    if (!session?.user) {
      toast.add({
        title: "Sign in to save favorites",
        description: "Use a customer account to save equipment.",
      })
      router.push("/signIn")
      return
    }

    if (session.user.role !== "customer") {
      toast.add({
        title: "Customer accounts only",
        description: "Only customer accounts can save favorites.",
      })
      return
    }

    setSaving(true)
    const result = await toggleFavorite(item._id)
    setSaving(false)

    if (!result?.ok) {
      toast.add({
        title: "Could not update favorites",
        description: result?.error ?? "Please try again in a moment.",
      })
      return
    }

    toast.add({
      title: result.saved ? "Saved to favorites" : "Removed from favorites",
      description: result.saved
        ? `${item.equipmentName} was added to your favorites.`
        : `${item.equipmentName} was removed from your favorites.`,
    })
    router.push("/dashboard/customer/favorites")
  }

  return (
    <article
      id={`equipment-${item._id}`}
      className={cn(
        "rentora-card group relative flex overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1",
        isList ? "flex-col sm:flex-row" : "flex-col"
      )}
    >
      <Link
        href={`/all-equipment/${item._id}`}
        aria-label={`View details for ${item.equipmentName}`}
        className="absolute inset-0 z-10 rounded-xl"
      />

      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-[#12142e]",
          isList
            ? "aspect-[16/10] sm:aspect-auto sm:w-[270px]"
            : "aspect-[16/10]"
        )}
      >
        <EquipmentImage
          src={image}
          fallbackSrc={getFallbackEquipmentImage(item.category)}
          alt={item.equipmentName}
          fill
          sizes={
            isList
              ? "(min-width: 640px) 270px, 100vw"
              : "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          }
          className="object-cover transition duration-500 group-hover:scale-105"
        />

        <span
          className={cn(
            "absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold",
            status.className
          )}
        >
          {status.label}
        </span>

        <button
          type="button"
          onClick={handleFavoriteClick}
          disabled={saving}
          aria-label={saved ? "Remove from favorites" : "Add to favorites"}
          className={cn(
            "absolute top-3 right-3 z-20 grid size-8 place-items-center rounded-full backdrop-blur transition disabled:cursor-not-allowed disabled:opacity-60",
            saved
              ? "bg-rose-500 text-white"
              : "bg-[#171936]/80 text-white/80 hover:text-rose-300"
          )}
        >
          <Heart className={cn("size-4", saved && "fill-current")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[14.5px] font-semibold text-white">
              {item.equipmentName}
            </h3>
            <p className="mt-0.5 truncate text-[10.5px] text-white/40">
              {[item.brand, item.model].filter(Boolean).join(" · ")}
            </p>
          </div>

          <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-amber-300">
            <Star className="size-3 fill-current" />
            {rating.score}
            <span className="text-white/35">({rating.reviews})</span>
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span
            className={cn(
              "w-fit rounded-full px-2.5 py-0.5 text-[10px] font-medium",
              category.className
            )}
          >
            {category.label}
          </span>
          {item.condition ? (
            <span className="text-[10px] text-white/35">{item.condition}</span>
          ) : null}
        </div>

        <p className="mt-2.5 flex items-center gap-1 text-[11px] text-white/45">
          <MapPin className="size-3 shrink-0" />
          <span className="truncate">{item.location}</span>
        </p>

        <div className="mt-auto pt-3.5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <p className="text-[19px] leading-none font-bold text-white">
              {formatPrice(item.rentalPrice)}
              <span className="ml-1 text-[10.5px] font-normal text-white/40">
                / {getRentalPeriodLabel(item.rentalType)}
              </span>
            </p>

            <div className="flex items-center gap-1 rounded-md border border-white/5 bg-[#0d1029] p-0.5">
              {["Daily", "Weekly", "Monthly"].map((type) => (
                <span
                  key={type}
                  className={cn(
                    "rounded px-1.5 py-1 text-[9px] font-medium",
                    item.rentalType === type
                      ? "bg-[#7c3aed]/25 text-[#c4b5fd]"
                      : "text-white/35"
                  )}
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[10px] text-white/35">
              {item.availableQuantity ?? 0} available
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-4 py-2 text-[11px] font-semibold text-white">
              View Details
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
