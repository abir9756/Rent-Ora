import Link from "next/link"
import {
  Camera,
  Construction,
  Cpu,
  CalendarHeart,
  Tractor,
  Truck,
} from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"
import { cn } from "@/lib/utils"

const categories = [
  {
    name: "Construction",
    suffix: "Equipment",
    icon: Construction,
    accent: "text-amber-300",
  },
  {
    name: "Photography",
    suffix: "Equipment",
    icon: Camera,
    accent: "text-[#c084fc]",
  },
  {
    name: "Vehicles &",
    suffix: "Transportation",
    icon: Truck,
    accent: "text-[#c084fc]",
  },
  {
    name: "Agriculture",
    suffix: "Equipment",
    icon: Tractor,
    accent: "text-[#c084fc]",
  },
  {
    name: "Electronics",
    suffix: "",
    icon: Cpu,
    accent: "text-[#c084fc]",
  },
  {
    name: "Event",
    suffix: "Equipment",
    icon: CalendarHeart,
    accent: "text-[#c084fc]",
  },
]

export function PopularCategories() {
  return (
    <section
      id="categories"
      className="mx-auto w-full max-w-[1500px] scroll-mt-24 px-5 py-6 md:px-8 lg:px-12 lg:py-8"
    >
      <SectionHeading
        title="Popular Categories"
        description="Browse by category and find what you need."
        action={{ label: "View All Categories", href: "#categories" }}
      />

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => {
          const Icon = category.icon

          return (
            <Link
              key={category.name}
              href="#featured"
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-[#8b5cf6]/20 bg-gradient-to-b from-[#171936] to-[#0d1029] px-3 py-4 text-center transition hover:-translate-y-1 hover:border-[#8b5cf6]/65 hover:shadow-[0_0_25px_rgba(124,58,237,0.18)]"
            >
              <span
                className={cn(
                  "grid place-items-center transition group-hover:text-white",
                  category.accent
                )}
              >
                <Icon className="size-7" />
              </span>
              <span className="text-[13px] leading-4 font-semibold text-white/90 group-hover:text-white">
                {category.name}
                {category.suffix ? (
                  <span className="block font-normal text-white/60">
                    {category.suffix}
                  </span>
                ) : null}
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
