import Image from "next/image"
import { Star } from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"

const testimonials = [
  {
    name: "Rahim Ahmed",
    quote: "Amazing platform! Found the perfect excavator for our project.",
    avatar:
      "https://images.pexels.com/photos/37148308/pexels-photo-37148308.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    name: "Nusrat Jahan",
    quote: "Super easy to use and great customer support!",
    avatar:
      "https://images.pexels.com/photos/36646353/pexels-photo-36646353.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    name: "Tanvir Ahmed",
    quote: "Highly recommended for construction projects.",
    avatar:
      "https://images.pexels.com/photos/12311572/pexels-photo-12311572.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    name: "Mehedi Hasan",
    quote: "Reliable service and competitive prices.",
    avatar:
      "https://images.pexels.com/photos/36712860/pexels-photo-36712860.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto w-full max-w-[1500px] scroll-mt-24 px-5 py-6 md:px-8 lg:px-12 lg:py-8"
    >
      <SectionHeading
        title="Customer Reviews"
        description="Trusted by thousands of happy customers."
        action={{ label: "View All Reviews", href: "#testimonials" }}
      />

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="rentora-card flex flex-col rounded-xl p-3.5"
          >
            <div className="flex items-center gap-2.5">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-[13px] font-semibold text-white">
                  {testimonial.name}
                </p>
                <div className="mt-1 flex gap-0.5 text-[#facc15]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3 flex-1 text-[11.5px] leading-[1.45] text-white/65">
              “{testimonial.quote}”
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
