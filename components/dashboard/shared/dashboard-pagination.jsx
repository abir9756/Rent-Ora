"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function DashboardPagination({
  page = 1,
  totalPages = 1,
  onPageChange,
  summary,
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 px-4 py-3.5">
      <p className="text-[11px] text-white/40">{summary}</p>

      <div className="flex flex-wrap items-center justify-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange?.(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/55 transition hover:border-purple-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange?.(pageNumber)}
            aria-label={`Page ${pageNumber}`}
            aria-current={pageNumber === page ? "page" : undefined}
            className={cn(
              "grid size-8 place-items-center rounded-lg text-[11px] font-semibold transition",
              pageNumber === page
                ? "bg-[#7c3aed] text-white shadow-lg shadow-purple-950/40"
                : "text-white/50 hover:bg-white/5 hover:text-white"
            )}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange?.(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/55 transition hover:border-purple-500/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
