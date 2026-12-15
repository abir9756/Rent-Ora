import { AboutView } from "@/components/about/about-view"
import { Footer } from "@/components/home/footer"

export const metadata = {
  title: "About RENTORA — Equipment Rental Made Simple",
  description:
    "RENTORA makes it easier to find and rent the equipment you need while helping owners put idle equipment to work.",
}

export default function AboutPage() {
  return (
    <div className="min-h-svh overflow-x-hidden text-white selection:bg-[#8b5cf6] selection:text-white">
      <main>
        <AboutView />
      </main>

      <Footer />
    </div>
  )
}
