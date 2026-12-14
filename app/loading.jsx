import Image from "next/image"

import { RentoraMark } from "@/components/shared/rentora-mark"

export default function Loading() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07041a] px-4">
      <Image
        src="/image/hero-excavator.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0424] via-[#170a3d]/85 to-[#090420]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(124,58,237,0.30),transparent_55%)]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <RentoraMark className="size-16 drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]" />

        <h1 className="mt-4 text-[30px] font-extrabold tracking-tight text-white sm:text-[34px]">
          RENTORA
        </h1>

        <p className="mt-2 text-[11.5px] text-white/55">
          Loading your experience...
        </p>

        <span className="mt-7 grid size-12 place-items-center rounded-full border border-white/10 bg-white/5">
          <span className="size-8 animate-spin rounded-full border-2 border-white/10 border-t-[#a855f7]" />
        </span>
      </div>

      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-wide whitespace-nowrap text-white/30">
        Rentora • Equipment Rental Marketplace
      </p>
    </div>
  )
}
