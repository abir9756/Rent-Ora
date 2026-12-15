"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import { getRentalPeriodLabel } from "@/lib/payment"
import {
  formatPrice,
  getCategoryMeta,
} from "@/components/all-equipment/equipment-utils"

const tabs = ["Description", "Specifications", "Rental Terms"]

const defaultDescription =
  "This equipment is maintained to a high standard and is ready for your next project. It comes with everything you need to get started right away."

const defaultTerms =
  "Equipment must be returned in the same condition it was rented. Late returns may incur additional charges. Damage beyond normal wear and tear will be charged to the renter."

export function DetailTabs({ equipment }) {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const category = getCategoryMeta(equipment.category)

  const specifications = [
    { label: "Brand", value: equipment.brand },
    { label: "Model", value: equipment.model },
    { label: "Category", value: category.label },
    { label: "Condition", value: equipment.condition },
    { label: "Rental Type", value: equipment.rentalType },
    {
      label: "Rental Price",
      value: `${formatPrice(equipment.rentalPrice)} / ${getRentalPeriodLabel(equipment.rentalType)}`,
    },
  ].filter((item) => item.value)

  return (
    <section className="rentora-card overflow-hidden rounded-2xl">
      <div className="flex items-center gap-6 overflow-x-auto border-b border-white/5 px-5">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "relative shrink-0 py-4 text-[12.5px] font-medium transition",
              activeTab === tab
                ? "text-white"
                : "text-white/45 hover:text-white/75"
            )}
          >
            {tab}
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#8b5cf6] transition",
                activeTab === tab ? "opacity-100" : "opacity-0"
              )}
            />
          </button>
        ))}
      </div>

      <div className="px-5 py-5">
        {activeTab === "Description" ? (
          <p className="max-w-3xl text-[12.5px] leading-6 text-white/60">
            {equipment.description || defaultDescription}
          </p>
        ) : null}

        {activeTab === "Specifications" ? (
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specifications.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/5 bg-[#0d1029]/60 px-3.5 py-3"
              >
                <dt className="text-[10px] tracking-wide text-white/35 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[12.5px] font-medium text-white">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {activeTab === "Rental Terms" ? (
          <p className="max-w-3xl text-[12.5px] leading-6 text-white/60">
            {equipment.rentalTerms || defaultTerms}
          </p>
        ) : null}
      </div>
    </section>
  )
}
