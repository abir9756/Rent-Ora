"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function AdminPagination({ summary, pages = [1], current = 1 }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 px-4 py-3.5">
      <p className="text-[10.5px] text-white/40">{summary}</p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          className="grid size-7 place-items-center rounded-md border border-white/10 text-white/50 transition hover:border-purple-500/50 hover:text-white"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        {pages.map((page, index) =>
          typeof page === "number" ? (
            <button
              key={page}
              type="button"
              aria-label={`Page ${page}`}
              aria-current={page === current ? "page" : undefined}
              className={cn(
                "grid size-7 place-items-center rounded-md text-[10.5px] font-semibold transition",
                page === current
                  ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-950/40"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              )}
            >
              {page}
            </button>
          ) : (
            <span
              key={`ellipsis-${index}`}
              className="grid size-7 place-items-center text-[10.5px] text-white/35"
            >
              {page}
            </span>
          )
        )}

        <button
          type="button"
          aria-label="Next page"
          className="grid size-7 place-items-center rounded-md border border-white/10 text-white/50 transition hover:border-purple-500/50 hover:text-white"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
