"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  CalendarDays,
  ChevronRight,
  CircleCheck,
  Heart,
  Home,
  MapPin,
  Package,
  Star,
} from "lucide-react"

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
} from "@/components/all-equipment/equipment-utils"
import { DetailTabs } from "@/components/all-equipment/detail/detail-tabs"
import { BookingPanel } from "@/components/all-equipment/detail/booking-panel"
import { OwnerCard } from "@/components/all-equipment/detail/owner-card"
import { RentalTermsCard } from "@/components/all-equipment/detail/rental-terms-card"
import {
  isEquipmentApproved,
  isEquipmentRejected,
} from "@/lib/equipment-status"

const rentalTypes = ["Daily", "Weekly", "Monthly"]

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3 sm:items-center">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#7c3aed]/15 text-[#c4b5fd]">
        <Icon className="size-4" />
      </span>

      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-3">
        <span className="block text-[10px] text-white/45 sm:w-[120px] sm:shrink-0 sm:text-[11.5px]">
          {label}
        </span>

        <span className="mt-0.5 block min-w-0 text-[12px] font-medium break-words text-white sm:mt-0 sm:flex-1">
          {children}
        </span>
      </div>
    </div>
  )
}

export function EquipmentDetailView({ equipment, breadcrumb }) {
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const { ready, isFavorite, toggleFavorite } = useFavorites()
  const [saving, setSaving] = useState(false)
  const saved = ready && isFavorite(equipment._id)

  const handleFavoriteClick = async () => {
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
    const result = await toggleFavorite(equipment._id)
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
        ? `${equipment.equipmentName} was added to your favorites.`
        : `${equipment.equipmentName} was removed from your favorites.`,
    })
    router.push("/dashboard/customer/favorites")
  }
  const category = getCategoryMeta(equipment.category)
  const rating = getRating(equipment)
  const available = Number(equipment.availableQuantity) || 0
  const approved = isEquipmentApproved(equipment.status)
  const rejected = isEquipmentRejected(equipment.status)
  const isAvailable = approved && available > 0
  const statusLabel = !approved
    ? rejected
      ? "Not Approved"
      : "Pending Approval"
    : isAvailable
      ? "Available"
      : "Unavailable"
  const statusClassName = !approved
    ? rejected
      ? "bg-rose-500 text-white"
      : "bg-amber-400 text-[#2a1a00]"
    : isAvailable
      ? "bg-emerald-500 text-white"
      : "bg-rose-500 text-white"
  const activeRentalType = rentalTypes.includes(equipment.rentalType)
    ? equipment.rentalType
    : "Daily"

  return (
    <div className="mx-auto w-full max-w-[1500px] px-5 pt-6 pb-12 md:px-8 lg:px-12">
      {breadcrumb ?? (
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/40">
          <Link
            href="/"
            aria-label="Home"
            className="inline-flex items-center transition hover:text-white"
          >
            <Home className="size-3.5" />
          </Link>
          <ChevronRight className="size-3" />
          <Link href="/all-equipment" className="transition hover:text-white">
            All Equipment
          </Link>
          <ChevronRight className="size-3" />
          <span className="max-w-[220px] truncate text-[#c4b5fd]">
            {equipment.equipmentName}
          </span>
        </nav>
      )}

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="rentora-card relative aspect-[4/3] overflow-hidden rounded-2xl">
              <EquipmentImage
                src={getEquipmentImage(equipment)}
                fallbackSrc={getFallbackEquipmentImage(equipment.category)}
                alt={equipment.equipmentName}
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />

              <button
                type="button"
                onClick={handleFavoriteClick}
                disabled={saving}
                aria-label={
                  saved ? "Remove from favorites" : "Add to favorites"
                }
                className={cn(
                  "absolute top-3 right-3 grid size-9 place-items-center rounded-full backdrop-blur transition disabled:cursor-not-allowed disabled:opacity-60",
                  saved
                    ? "bg-rose-500 text-white"
                    : "bg-[#171936]/80 text-white/80 hover:text-rose-300"
                )}
              >
                <Heart className={cn("size-[18px]", saved && "fill-current")} />
              </button>
            </div>

            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-semibold",
                    statusClassName
                  )}
                >
                  <CircleCheck className="size-3.5" />
                  {statusLabel}
                </span>

                <button
                  type="button"
                  onClick={handleFavoriteClick}
                  disabled={saving}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
                    saved
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-purple-500/40 text-[#d8b4fe] hover:bg-purple-500/10 hover:text-white"
                  )}
                >
                  <Heart className={cn("size-3.5", saved && "fill-current")} />
                  {saved ? "Saved" : "Add to Favorites"}
                </button>
              </div>

              <h1 className="mt-3 text-[24px] leading-[1.15] font-bold text-white sm:text-[27px]">
                {equipment.equipmentName}
              </h1>

              <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-white/45">
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-white">{rating.score}</span>
                <span>({rating.reviews} reviews)</span>
              </p>

              <p className="mt-3 text-[27px] leading-none font-bold text-[#c4b5fd]">
                {formatPrice(equipment.rentalPrice)}
                <span className="ml-2 text-[12px] font-normal text-white/40">
                  / {getRentalPeriodLabel(activeRentalType)}
                </span>
              </p>

              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
                <InfoRow icon={Package} label="Category">
                  {category.label}
                </InfoRow>

                <InfoRow icon={CalendarDays} label="Rental Type">
                  <span className="flex flex-wrap items-center gap-1.5">
                    {rentalTypes.map((type) => (
                      <span
                        key={type}
                        className={cn(
                          "rounded-md px-2.5 py-1 text-[10px] font-medium",
                          type === activeRentalType
                            ? "bg-[#7c3aed] text-white"
                            : "bg-white/5 text-white/40"
                        )}
                      >
                        {type}
                      </span>
                    ))}
                  </span>
                </InfoRow>

                <InfoRow icon={MapPin} label="Location">
                  {equipment.location || "Bangladesh"}
                </InfoRow>

                <InfoRow icon={CalendarDays} label="Available Quantity">
                  {available} Unit{available === 1 ? "" : "s"}
                </InfoRow>
              </div>

              {[equipment.brand, equipment.model, equipment.condition].filter(
                Boolean
              ).length > 0 ? (
                <p className="mt-4 text-[10.5px] text-white/35">
                  {[equipment.brand, equipment.model, equipment.condition]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
            </div>
          </div>

          <DetailTabs equipment={equipment} />

          <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
            <OwnerCard equipment={equipment} />
            <RentalTermsCard />
          </div>
        </div>

        <aside className="lg:sticky lg:top-[96px]">
          <BookingPanel equipment={equipment} />
        </aside>
      </div>
    </div>
  )
}
