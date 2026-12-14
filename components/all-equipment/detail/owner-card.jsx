"use client"

import { BadgeCheck, Mail } from "lucide-react"

import { toast } from "@/components/ui/toast"
import { getRating } from "@/components/all-equipment/equipment-utils"

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)

  if (parts.length === 0) {
    return "RO"
  }

  return `${parts[0][0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase()
}

export function OwnerCard({ equipment }) {
  const owner = equipment ?? {}
  const ownerName = owner.ownerName || "Rentora Owner"
  const rating = getRating(equipment)

  const handleContact = (event) => {
    if (!owner.ownerEmail) {
      event.preventDefault()
      toast.add({
        title: "Contact unavailable",
        description: "This owner hasn't shared an email address yet.",
      })
    }
  }

  const stats = [
    { label: "Listings", value: "125" },
    { label: "Rating", value: rating.score },
    { label: "Years On Rentora", value: "2 Years" },
  ]

  return (
    <section className="rentora-card rounded-2xl p-4">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#c084fc] to-[#6d28d9] text-[20px] font-bold text-white ring-2 ring-white/10">
          { getInitials(ownerName)}
        </span>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[14.5px] font-semibold text-white">
            <span className="truncate">{ownerName}</span>
            <BadgeCheck className="size-4 shrink-0 fill-[#8b5cf6] text-white" />
          </p>
          <p className="mt-1 text-[10.5px] text-white/40">
            Top Rated Owner · 95% Response Rate
          </p>
        </div>

        <a
          href={owner.ownerEmail ? `mailto:${owner.ownerEmail}` : "#"}
          onClick={handleContact}
          className="inline-flex h-9 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-purple-500/40 bg-[#7c3aed]/10 px-4 text-[11px] font-semibold text-[#d8b4fe] transition hover:bg-[#7c3aed]/25 hover:text-white sm:w-auto"
        >
          <Mail className="size-3.5" />
          Contact Owner
        </a>
      </div>

      <div className="mt-4 grid grid-cols-3 divide-x divide-white/10 border-t border-white/5 pt-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="px-3 text-center first:pl-0 last:pr-0"
          >
            <p className="text-[16px] font-bold text-white">{stat.value}</p>
            <p className="mt-0.5 text-[9.5px] text-white/40">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
