"use client"

import { useState } from "react"
import { RotateCcw, SlidersHorizontal, X } from "lucide-react"

import { formatPrice } from "@/components/all-equipment/equipment-utils"

const rentalTypes = ["Daily", "Weekly", "Monthly"]

export function FiltersPanel({
  categories,
  priceLimit,
  initialFilters,
  onApply,
  onReset,
  onClose,
}) {
  const [draft, setDraft] = useState(initialFilters)

  const toggleCategory = (category) => {
    const active = draft.categories.includes(category)

    setDraft({
      ...draft,
      categories: active
        ? draft.categories.filter((item) => item !== category)
        : [...draft.categories, category],
    })
  }

  const handleReset = () => {
    setDraft({
      categories: [],
      rentalType: "",
      maxPrice: priceLimit,
      availableOnly: false,
    })
    onReset()
  }

  return (
    <div className="rentora-card rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-[14px] font-semibold text-white">
          <SlidersHorizontal className="size-4 text-[#a78bfa]" />
          Filters
        </h2>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-[10.5px] font-medium text-white/45 transition hover:text-white"
        >
          <RotateCcw className="size-3" />
          Reset
        </button>

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="grid size-7 place-items-center rounded-full bg-white/5 text-white/60 transition hover:text-white"
          >
            <X className="size-3.5" />
          </button>
        ) : null}
      </div>

      <div className="mt-5 border-t border-white/8 pt-4">
        <h3 className="text-[10.5px] font-semibold tracking-[0.12em] text-white/45 uppercase">
          Category
        </h3>

        <div className="mt-3 space-y-2.5">
          {categories.map((category) => (
            <label
              key={category.value}
              className="flex cursor-pointer items-center gap-2.5 text-[12px] text-white/70 transition hover:text-white"
            >
              <input
                type="checkbox"
                checked={draft.categories.includes(category.value)}
                onChange={() => toggleCategory(category.value)}
                className="size-4 shrink-0 accent-[#7c3aed]"
              />
              <span className="flex-1">{category.label}</span>
              <span className="text-[10.5px] text-white/35">
                {category.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-white/8 pt-4">
        <h3 className="text-[10.5px] font-semibold tracking-[0.12em] text-white/45 uppercase">
          Rental Type
        </h3>

        <div className="mt-3 space-y-2.5">
          {rentalTypes.map((type) => (
            <label
              key={type}
              className="flex cursor-pointer items-center gap-2.5 text-[12px] text-white/70 transition hover:text-white"
            >
              <input
                type="radio"
                name="rentalType"
                checked={draft.rentalType === type}
                onChange={() => setDraft({ ...draft, rentalType: type })}
                className="size-4 shrink-0 accent-[#7c3aed]"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-white/8 pt-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[10.5px] font-semibold tracking-[0.12em] text-white/45 uppercase">
            Price Range
          </h3>
          <span className="text-[10.5px] font-medium text-[#c4b5fd]">
            Up to {formatPrice(draft.maxPrice)}
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={priceLimit}
          step={500}
          value={draft.maxPrice}
          onChange={(event) =>
            setDraft({ ...draft, maxPrice: Number(event.target.value) })
          }
          className="mt-3 w-full accent-[#7c3aed]"
          aria-label="Maximum rental price per day"
        />

        <div className="mt-1 flex justify-between text-[10px] text-white/35">
          <span>৳0</span>
          <span>{formatPrice(priceLimit)}</span>
        </div>
      </div>

      <div className="mt-5 border-t border-white/8 pt-4">
        <h3 className="text-[10.5px] font-semibold tracking-[0.12em] text-white/45 uppercase">
          Availability
        </h3>

        <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-[12px] text-white/70 transition hover:text-white">
          <input
            type="checkbox"
            checked={draft.availableOnly}
            onChange={(event) =>
              setDraft({ ...draft, availableOnly: event.target.checked })
            }
            className="size-4 shrink-0 accent-[#7c3aed]"
          />
          In stock only
        </label>
      </div>

      <button
        type="button"
        onClick={() => onApply(draft)}
        className="mt-5 h-10 w-full rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-[12px] font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
      >
        Apply Filters
      </button>
    </div>
  )
}
