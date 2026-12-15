"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function AdminPagination({
  summary,
  page,
  totalPages,
  onPageChange,
  pages,
  current,
}) {
  const isInteractive = typeof onPageChange === "function"
  const activePage = isInteractive ? (page ?? 1) : (current ?? 1)
  const pageItems =
    isInteractive && typeof totalPages === "number"
      ? Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1)
      : (pages ?? [1])

  const goTo = (nextPage) => {
    if (!isInteractive) return
    const clamped = Math.min(Math.max(nextPage, 1), Math.max(1, totalPages))
    onPageChange?.(clamped)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 px-4 py-3.5">
      <p className="text-[10.5px] text-white/40">{summary}</p>

      <div className="flex flex-wrap items-center justify-center gap-1">
        <button
          type="button"
          onClick={() => goTo(activePage - 1)}
          disabled={isInteractive && activePage <= 1}
          aria-label="Previous page"
          className="grid size-7 place-items-center rounded-md border border-white/10 text-white/50 transition hover:border-purple-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        {pageItems.map((pageNumber, index) =>
          typeof pageNumber === "number" ? (
            <button
              key={pageNumber}
              type="button"
              onClick={() => goTo(pageNumber)}
              aria-label={`Page ${pageNumber}`}
              aria-current={pageNumber === activePage ? "page" : undefined}
              className={cn(
                "grid size-7 place-items-center rounded-md text-[10.5px] font-semibold transition",
                pageNumber === activePage
                  ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-950/40"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              )}
            >
              {pageNumber}
            </button>
          ) : (
            <span
              key={`ellipsis-${index}`}
              className="grid size-7 place-items-center text-[10.5px] text-white/35"
            >
              {pageNumber}
            </span>
          )
        )}

        <button
          type="button"
          onClick={() => goTo(activePage + 1)}
          disabled={isInteractive && activePage >= Math.max(1, totalPages ?? 1)}
          aria-label="Next page"
          className="grid size-7 place-items-center rounded-md border border-white/10 text-white/50 transition hover:border-purple-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
