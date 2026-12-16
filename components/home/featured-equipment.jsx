import { EquipmentCard } from "@/components/home/equipment-card"
import { SectionHeading } from "@/components/home/section-heading"
import {
  formatPrice,
  getCategoryMeta,
  getEquipmentImage,
  getFallbackEquipmentImage,
} from "@/components/all-equipment/equipment-utils"
import { getEquipment } from "@/lib/api/allEquipment"
import { isEquipmentApproved } from "@/lib/equipment-status"

export async function FeaturedEquipment() {
  let equipment = []

  try {
    const data = await getEquipment("")

    if (Array.isArray(data)) {
      equipment = data
        .filter((item) => isEquipmentApproved(item.status))
        .slice(-6)
        .map((item) => ({
          name: item.equipmentName,
          category: getCategoryMeta(item.category).label,
          price: formatPrice(item.rentalPrice),
          location: item.location,
          image: getEquipmentImage(item),
          fallbackSrc: getFallbackEquipmentImage(item.category),
          alt: item.equipmentName,
          rentalType: item.rentalType,
          href: `/all-equipment/${item._id}`,
        }))
    }
  } catch (error) {
    console.error("Failed to load featured equipment:", error)
  }

  return (
    <section
      id="featured"
      className="mx-auto w-full max-w-[1500px] scroll-mt-24 px-5 py-6 md:px-8 lg:px-12 lg:py-8"
    >
      <SectionHeading
        title="Featured Equipment"
        description="Top-rated equipment available for rent."
        action={{ label: "View All Equipment", href: "/all-equipment" }}
      />

      {equipment.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {equipment.map((item) => (
            <EquipmentCard key={item.name} {...item} />
          ))}
        </div>
      ) : (
        <div className="rentora-card mt-4 rounded-xl px-5 py-8 text-center text-[12px] text-white/45">
          Featured equipment is unavailable right now. Please check back soon.
        </div>
      )}
    </section>
  )
}
