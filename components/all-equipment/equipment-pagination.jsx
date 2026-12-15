"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function EquipmentPagination({
  page,
  totalPages,
  shownFrom,
  shownTo,
  total,
  onPageChange,
}) {
  if (total === 0) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-5 sm:flex-row">
      <p className="text-[11.5px] text-white/45">
        Showing{" "}
        <span className="font-medium text-white/75">
          {shownFrom}–{shownTo}
        </span>{" "}
        of <span className="font-medium text-white/75">{total}</span> equipment
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
          className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/60 transition hover:border-[#8b5cf6]/40 hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pages.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onPageChange(value)}
            aria-current={value === page ? "page" : undefined}
            className={cn(
              "grid size-8 place-items-center rounded-lg border text-[11.5px] font-medium transition",
              value === page
                ? "border-transparent bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white"
                : "border-white/10 text-white/55 hover:border-[#8b5cf6]/40 hover:text-white"
            )}
          >
            {value}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
          className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/60 transition hover:border-[#8b5cf6]/40 hover:text-white disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
