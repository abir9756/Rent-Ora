import Link from "next/link"
import { ArrowRight, Heart, MapPin } from "lucide-react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import { EquipmentImage } from "@/components/all-equipment/equipment-image"

const categoryStyles = {
  Construction: "bg-amber-400/15 text-amber-300",
  Photography: "bg-sky-500/15 text-sky-300",
  Transportation: "bg-blue-500/15 text-blue-300",
  Agriculture: "bg-emerald-500/15 text-emerald-300",
  Electronics: "bg-violet-500/15 text-violet-300",
}

export function EquipmentCard({
  name,
  category,
  price,
  location,
  image,
  fallbackSrc,
  alt,
  rentalType,
  href = "#featured",
}) {
  return (
    <article className="rentora-card group relative flex flex-col overflow-hidden rounded-xl transition duration-300 hover:-translate-y-1">
      <Link
        href={href}
        aria-label={`View details for ${name}`}
        className="absolute inset-0 z-10 rounded-xl"
      />

      <div className="relative aspect-[3/2] overflow-hidden">
        <EquipmentImage
          src={image}
          fallbackSrc={fallbackSrc}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 17vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          aria-label={`Save ${name}`}
          className="absolute top-2 right-2 z-20 grid size-7 place-items-center rounded-full bg-[#2a1454]/70 text-white/80 backdrop-blur transition hover:text-[#f472b6]"
        >
          <Heart className="size-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pt-3 pb-3.5">
        <h3 className="text-[14px] leading-5 font-semibold text-white">
          {name}
        </h3>

        <span
          className={cn(
            "mt-2 w-fit rounded-full px-2.5 py-0.5 text-[10px] font-medium",
            categoryStyles[category]
          )}
        >
          {category}
        </span>

        <p className="mt-2.5 text-[15px] font-semibold text-white">
          {price}
          <span className="ml-1 text-[11px] font-normal text-white/45">
            / {getRentalPeriodLabel(rentalType)}
          </span>
        </p>

        <p className="mt-1.5 mb-3.5 flex items-center gap-1 text-xs text-white/45">
          <MapPin className="size-3" />
          {location}
        </p>

        <Link
          href={href}
          className="relative z-20 mt-auto flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] py-2.5 text-[12px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          View Details
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  )
}
