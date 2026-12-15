import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Handshake } from "lucide-react"

export function CtaBanner() {
  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 pb-7 md:px-6 lg:px-8 lg:pb-9">
      <div className="relative isolate overflow-hidden rounded-2xl border border-[#a855f7]/40 bg-[#4c1d95] px-5 py-5 sm:px-6">
        <Image
          src="/image/rentora-why-choose-bg.png"
          alt=""
          fill
          sizes="(min-width: 1280px) 1500px, 100vw"
          className="object-cover object-[center_75%]"
        />
        <div className="absolute inset-0 bg-[#6d28d9]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4c1d95]/95 via-[#5b21b6]/55 to-transparent" />

        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#7c3aed]/30 text-[#ddd6fe] shadow-[0_0_28px_rgba(168,85,247,0.55)] ring-1 ring-[#c084fc]/60">
            <Handshake className="size-5" />
          </span>

          <div className="min-w-0 md:max-w-xl">
            <h2 className="text-[23px] leading-tight font-semibold tracking-tight text-white sm:text-[25px]">
              Ready to Rent Your Next Equipment?
            </h2>
            <p className="mt-1 text-[12.5px] text-white/70">
              Join RENTORA today and get started in minutes.
            </p>
          </div>

          <Link
            href="/signUp"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#c4b5fd] px-5 py-2 text-[12px] font-semibold text-[#2e1065] shadow-lg shadow-purple-950/30 transition hover:bg-white md:ml-4"
          >
            Get Started
            <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
