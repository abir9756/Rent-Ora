import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"

export function EquipmentHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[#2a0b5e]" />
      <Image
        src="/image/hero-excavator.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center] opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#150437] via-[#2a0b5e]/90 to-[#2a0b5e]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080b24]/70 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 pt-10 pb-16 md:px-8 lg:px-12 lg:pt-12 lg:pb-20">
        <div className="flex items-center gap-1.5 text-[11.5px] text-white/55">
          <Link
            href="/"
            className="inline-flex items-center gap-1 transition hover:text-white"
          >
            <Home className="size-3.5" />
            Home
          </Link>
          <ChevronRight className="size-3.5 text-white/30" />
          <span className="text-[#c4b5fd]">All Equipment</span>
        </div>

        <h1 className="mt-3 text-[36px] leading-tight font-bold tracking-tight text-white sm:text-[44px] lg:text-[50px]">
          All Equipment
        </h1>
        <p className="mt-3 max-w-xl text-[13.5px] leading-6 text-white/70 sm:text-[14.5px]">
          Discover trusted construction, photography, transport, agriculture and
          electronics equipment — ready to rent for your next project.
        </p>
      </div>
    </section>
  )
}
