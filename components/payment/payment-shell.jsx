import Link from "next/link"

import { RentoraMark } from "@/components/shared/rentora-mark"

// Shared dark-purple payment frame so the checkout and confirmation screens use
// the same theme as the rest of RENTORA.
export function PaymentShell({ headerRight, children }) {
  return (
    <div className="relative min-h-svh w-full overflow-hidden bg-[#070312] px-4 py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 size-[460px] -translate-x-1/2 rounded-full bg-[#7c3aed]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 size-[320px] rounded-full bg-[#4c1d95]/25 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[620px] rounded-[28px] bg-gradient-to-b from-[#8b5cf6] via-[#4c1d95]/60 to-[#1e1b4b] p-px shadow-[0_0_70px_-10px_rgba(124,58,237,0.6)]">
        <div className="relative overflow-hidden rounded-[27px] bg-[#080417]">
          <header className="flex items-center justify-between gap-3 border-b border-white/5 px-5 py-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2">
              <RentoraMark className="size-8" />
              <span className="text-[17px] font-bold tracking-tight text-white">
                Rentora
              </span>
            </Link>

            {headerRight}
          </header>

          {children}
        </div>
      </div>
    </div>
  )
}
