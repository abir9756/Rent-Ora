import Link from "next/link"
import { ArrowRight, Home, SearchX } from "lucide-react"

export const metadata = {
  title: "Page not found — RENTORA",
  description:
    "The page you are looking for does not exist or may have been moved.",
}

// Root 404: rendered for unmatched URLs and for notFound() calls that have no
// closer boundary, so it must stay a Server Component with plain links.
export default function NotFound() {
  return (
    <main className="relative flex min-h-[75svh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c3aed]/15 blur-[120px]"
      />

      <div className="relative flex flex-col items-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-[#7c3aed]/15 text-[#c084fc] ring-1 ring-[#8b5cf6]/25">
          <SearchX className="size-7" />
        </span>

        <p className="mt-5 bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#7c3aed] bg-clip-text text-[48px] leading-none font-extrabold tracking-tight text-transparent sm:text-[60px]">
          404
        </p>

        <h1 className="mt-3 text-[22px] font-bold text-white sm:text-[26px]">
          This page took a wrong turn
        </h1>
        <p className="mt-2 max-w-sm text-[12.5px] leading-6 text-white/45">
          The page you are looking for doesn&apos;t exist, may have been
          removed, or the link is broken. Let&apos;s get you back to the
          equipment.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] px-6 py-2.5 text-[12px] font-semibold text-white transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
          >
            <Home className="size-3.5" />
            Back to Home
          </Link>

          <Link
            href="/all-equipment"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-2.5 text-[12px] font-semibold text-white/70 transition hover:border-purple-400/50 hover:text-white"
          >
            Browse Equipment
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      <p className="relative mt-10 text-[10px] tracking-wide text-white/25">
        Rentora • Equipment Rental Marketplace
      </p>
    </main>
  )
}
