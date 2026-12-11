import { EquipmentCard } from "@/components/home/equipment-card"
import { SectionHeading } from "@/components/home/section-heading"

const equipment = [
  {
    name: "Caterpillar 320 Excavator",
    category: "Construction",
    price: "৳8,500",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/27986721/pexels-photo-27986721.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Yellow excavator with its arm raised",
  },
  {
    name: "Sony A7 IV Camera",
    category: "Photography",
    price: "৳2,000",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Professional camera with a large lens",
  },
  {
    name: "Mercedes-Benz Truck",
    category: "Transportation",
    price: "৳6,000",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/41158056/pexels-photo-41158056.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "White semi truck parked on a road",
  },
  {
    name: "Massey Ferguson Tractor",
    category: "Agriculture",
    price: "৳5,000",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/37386688/pexels-photo-37386688.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Red tractor standing in a green field",
  },
  {
    name: "DJI Mavic 3 Drone",
    category: "Electronics",
    price: "৳3,000",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/6726590/pexels-photo-6726590.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "White drone flying against a blue sky",
  },
  {
    name: "Honda Generator",
    category: "Electronics",
    price: "৳1,500",
    location: "Dhaka, BD",
    image:
      "https://images.pexels.com/photos/5693845/pexels-photo-5693845.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Portable power generator",
  },
]

export function FeaturedEquipment() {
  return (
    <section
      id="featured"
      className="mx-auto w-full max-w-[1500px] scroll-mt-24 px-5 py-6 md:px-8 lg:px-12 lg:py-8"
    >
      <SectionHeading
        title="Featured Equipment"
        description="Top-rated equipment available for rent."
        action={{ label: "View All Equipment", href: "#featured" }}
      />

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {equipment.map((item) => (
          <EquipmentCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  )
}
