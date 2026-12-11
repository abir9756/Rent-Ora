import Image from "next/image"
import { CalendarDays, LockKeyhole, ShieldCheck, Tag } from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"

const features = [
  {
    lines: ["Affordable", "Rental Prices"],
    description: "Get the best rates.",
    icon: Tag,
  },
  {
    lines: ["Verified", "Owners"],
    description: "Rent with confidence.",
    icon: ShieldCheck,
  },
  {
    lines: ["Flexible", "Rental Period"],
    description: "Rent for as long as you need.",
    icon: CalendarDays,
  },
  {
    lines: ["Secure", "Payments"],
    description: "Safe and secure transactions.",
    icon: LockKeyhole,
  },
]

export function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="relative isolate scroll-mt-24 overflow-hidden border-y border-[#8b5cf6]/20 py-6 lg:py-7"
    >
      <Image
        src="/image/rentora-why-choose-bg.png"
        alt="Construction site skyline with cranes and an excavator"
        fill
        sizes="100vw"
        className="object-cover object-[center_60%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080b24]/80 via-[#080b24]/30 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 md:px-8 lg:px-12">
        <SectionHeading
          title="Why Choose RENTORA?"
          description="Because you deserve the best."
        />

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:w-[70%] lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <article
                key={feature.lines.join(" ")}
                className="rentora-card flex flex-col items-center rounded-xl p-4 text-center backdrop-blur-md transition"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-[#7c3aed]/20 text-[#c084fc] ring-1 ring-[#a855f7]/25">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-3 text-[13px] leading-5 font-semibold text-white">
                  {feature.lines[0]}
                  <span className="block">{feature.lines[1]}</span>
                </h3>
                <p className="mt-1 text-[11px] leading-4 text-white/55">
                  {feature.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
