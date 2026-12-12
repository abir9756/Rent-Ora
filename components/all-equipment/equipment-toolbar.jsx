"use client"

import { ChevronDown, LayoutGrid, List, SlidersHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
]

export function EquipmentToolbar({
  total,
  sort,
  onSortChange,
  view,
  onViewChange,
  onOpenFilters,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-[12px] text-white/50">
        <span className="font-semibold text-white">{total}</span> equipment
        found
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onOpenFilters}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#12142e] px-3 py-2 text-[11px] font-medium text-white/70 transition hover:border-[#8b5cf6]/40 hover:text-white lg:hidden"
        >
          <SlidersHorizontal className="size-3.5" />
          Filters
        </button>

        <div className="relative">
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            aria-label="Sort equipment"
            className="h-9 appearance-none rounded-lg border border-white/10 bg-[#12142e] pr-8 pl-3 text-[11px] font-medium text-white/75 transition outline-none hover:border-[#8b5cf6]/40 focus:border-[#8b5cf6]/60"
          >
            {sortOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-[#12142e] text-white"
              >
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-white/40" />
        </div>

        <div className="flex items-center gap-0.5 rounded-lg border border-white/10 bg-[#12142e] p-0.5">
          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(
              "grid size-8 place-items-center rounded-md transition",
              view === "grid"
                ? "bg-[#7c3aed] text-white"
                : "text-white/45 hover:text-white"
            )}
          >
            <LayoutGrid className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewChange("list")}
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(
              "grid size-8 place-items-center rounded-md transition",
              view === "list"
                ? "bg-[#7c3aed] text-white"
                : "text-white/45 hover:text-white"
            )}
          >
            <List className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
