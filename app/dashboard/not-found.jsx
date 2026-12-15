import Link from "next/link"
import { ArrowLeft, LayoutDashboard, PackageSearch } from "lucide-react"

// Fallback for notFound() calls inside the dashboard so the 404 keeps the
// dashboard chrome instead of dropping to the bare root 404 page.
export default function DashboardNotFound() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <div className="relative w-full overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-b from-[#0e0a2c] via-[#0b0925] to-[#08051c] px-6 py-14 text-center shadow-[0_24px_70px_-45px_rgba(124,58,237,0.65)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 size-[280px] -translate-x-1/2 rounded-full bg-[#7c3aed]/15 blur-[100px]"
        />

        <div className="relative flex flex-col items-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
            <PackageSearch className="size-7" />
          </span>

          <h1 className="mt-5 text-[22px] font-bold text-white">
            Page not found
          </h1>
          <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-white/45">
            We couldn&apos;t find the dashboard page you were looking for. It
            may have been moved or removed.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-2.5 text-[12px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
            >
              <LayoutDashboard className="size-3.5" />
              Go to Dashboard
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-2.5 text-[12px] font-semibold text-white/70 transition hover:border-purple-400/50 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
