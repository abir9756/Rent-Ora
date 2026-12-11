import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  PackageCheck,
  Search,
} from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"

const steps = [
  {
    title: "Search",
    description: "Find the right equipment.",
    icon: Search,
  },
  {
    title: "Book",
    description: "Choose your rental dates.",
    icon: CalendarCheck,
  },
  {
    title: "Pay",
    description: "Complete secure payment.",
    icon: CreditCard,
  },
  {
    title: "Get It",
    description: "Start using your equipment.",
    icon: PackageCheck,
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="rentora-glow scroll-mt-24 border-y border-white/5 py-6 lg:py-7"
    >
      <div className="mx-auto w-full max-w-[1500px] px-5 md:px-8 lg:px-12">
        <SectionHeading
          title="How It Works"
          description="Renting equipment is easier than ever."
          action={{ label: "Learn More", href: "#how-it-works" }}
          actionVariant="button"
        />

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <div
                key={step.title}
                className="rentora-card relative rounded-xl p-3.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#5b21b6] text-[13px] font-semibold text-white shadow-lg shadow-purple-950/40">
                    {index + 1}
                  </span>
                  <Icon className="size-4 text-[#c084fc]" />
                </div>
                <h3 className="mt-2.5 text-[13px] font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1 text-[11px] leading-4 text-white/50">
                  {step.description}
                </p>

                {index < steps.length - 1 ? (
                  <ArrowRight className="absolute top-1/2 -right-[20px] hidden size-4 -translate-y-1/2 text-[#a855f7]/70 lg:block" />
                ) : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
