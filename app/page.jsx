import { CtaBanner } from "@/components/home/cta-banner"
import { FeaturedEquipment } from "@/components/home/featured-equipment"
import { Footer } from "@/components/home/footer"
import HeroSection from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import Navbar from "@/components/home/navbar"
import { PopularCategories } from "@/components/home/popular-categories"
import { Testimonials } from "@/components/home/testimonials"
import { WhyChoose } from "@/components/home/why-choose"

export default function Home() {
  return (
    <div className="min-h-svh overflow-x-hidden text-white selection:bg-[#8b5cf6] selection:text-white">
      <Navbar />

      <main>
        <HeroSection />
        <FeaturedEquipment />
        <PopularCategories />
        <WhyChoose />
        <HowItWorks />
        <Testimonials />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  )
}
