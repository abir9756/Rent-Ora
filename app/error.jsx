"use client"

import Image from "next/image"
import Link from "next/link"
import { HardHat, TriangleAlert } from "lucide-react"

export default function Error() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07041a] px-4">
      <Image
        src="/image/hero-excavator.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0426] via-[#1a0a3f]/85 to-[#090420]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(124,58,237,0.25),transparent_55%)]" />

      <HardHat
        aria-hidden="true"
        className="absolute right-[8%] bottom-[12%] hidden size-28 rotate-12 text-amber-400 drop-shadow-[0_0_35px_rgba(251,191,36,0.35)] sm:block"
        strokeWidth={1.4}
      />

      <div className="relative z-10 flex max-w-md flex-col items-center text-center">
        <span className="grid size-20 place-items-center rounded-2xl border border-rose-500/40 bg-rose-500/5 shadow-[0_0_45px_-15px_rgba(244,63,94,0.55)]">
          <TriangleAlert className="size-11 text-rose-500" strokeWidth={2.2} />
        </span>

        <h1 className="mt-6 text-[27px] leading-tight font-bold text-white sm:text-[32px]">
          Something Went Wrong!
        </h1>

        <p className="mt-3 max-w-sm text-[12px] leading-5 text-white/55">
          The page you are looking for might have been moved, deleted, or is
          temporarily unavailable.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#5b21b6] px-5 text-[11.5px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:from-[#8b5cf6] hover:to-[#7c3aed]"
        >
          Go Back Home
        </Link>
      </div>

      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-wide whitespace-nowrap text-white/30">
        Rentora • Equipment Rental Marketplace
      </p>
    </div>
  )
}
