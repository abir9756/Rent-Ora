import { Footer } from "@/components/home/footer"
import { HowItWorksView } from "@/components/how-it-works/how-it-works-view"

export const metadata = {
  title: "How It Works — RENTORA",
  description:
    "Learn how customers rent equipment and how owners list, manage, and track their rental business on RENTORA.",
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-svh overflow-x-hidden text-white selection:bg-[#8b5cf6] selection:text-white">
      <main>
        <HowItWorksView />
      </main>

      <Footer />
    </div>
  )
}
