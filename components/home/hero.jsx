import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, MapPin, Play, Search } from "lucide-react"

const heroImage = "/image/hero-excavator.png"

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroImage}
          alt="Yellow excavator working at sunset"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080b24]/90 via-[#080b24]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b24] via-transparent to-[#080b24]/20" />
      </div>

      <div className="mx-auto w-full max-w-[1500px] px-5 pt-11 pb-11 md:px-8 lg:px-12 lg:pt-14">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#a855f7]/40 bg-[#2a1454]/70 px-3 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur">
            <span className="size-1.5 rounded-full bg-[#c084fc]" />
            Rent · Work · Grow
          </span>

          <h1 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[58px]">
            Premium Equipment
            <span className="mt-0.5 block bg-gradient-to-r from-[#d8b4fe] via-[#a855f7] to-[#7c3aed] bg-clip-text text-transparent">
              On Rent
            </span>
          </h1>

          <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:text-base">
            Find and rent high-quality equipment for your projects — anytime,
            anywhere.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#featured"
              className="group inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:bg-[#8b5cf6]"
            >
              Explore Equipment
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[13px] font-medium text-white/90 backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              <span className="grid size-7 place-items-center rounded-full border border-white/30">
                <Play className="size-3 fill-current" />
              </span>
              Watch Video
            </Link>
          </div>
        </div>

        <SearchBar />
      </div>
    </section>
  )
}

export default HeroSection

function SearchBar() {
  return (
    <form
      action="#featured"
      className="mx-auto mt-7 w-full max-w-[1020px] rounded-2xl bg-white p-1.5 shadow-2xl shadow-black/40 md:rounded-full"
    >
      <div className="grid gap-1 md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-center">
        <label className="flex items-center gap-3 rounded-xl px-4 py-2.5 md:rounded-full">
          <Search className="size-4 shrink-0 text-slate-400" />
          <span className="sr-only">Search equipment</span>
          <input
            name="q"
            placeholder="Search equipment..."
            className="w-full bg-transparent text-[13px] text-slate-900 outline-none placeholder:text-slate-400"
          />
        </label>

        <label className="flex items-center gap-3 rounded-xl border-t border-slate-100 px-4 py-2.5 md:rounded-none md:border-t-0 md:border-l md:border-slate-200">
          <MapPin className="size-4 shrink-0 text-[#7c3aed]" />
          <span className="flex-1">
            <span className="block text-[10px] leading-3 text-slate-400">
              Location
            </span>
            <input
              name="location"
              defaultValue="Dhaka, BD"
              className="w-full bg-transparent text-[13px] font-medium text-slate-900 outline-none"
            />
          </span>
        </label>

        <label className="flex items-center gap-3 rounded-xl border-t border-slate-100 px-4 py-2.5 md:rounded-none md:border-t-0 md:border-l md:border-slate-200">
          <CalendarDays className="size-4 shrink-0 text-[#7c3aed]" />
          <span className="flex-1">
            <span className="block text-[10px] leading-3 text-slate-400">
              Rental Period
            </span>
            <input
              name="date"
              placeholder="Select Dates"
              className="w-full bg-transparent text-[13px] font-medium text-slate-900 outline-none placeholder:text-slate-400"
            />
          </span>
        </label>

        <button
          type="submit"
          className="mt-1 rounded-xl bg-[#7c3aed] px-8 py-3 text-[13px] font-semibold text-white transition hover:bg-[#8b5cf6] md:mt-0 md:mr-1 md:rounded-full"
        >
          Search
        </button>
      </div>
    </form>
  )
}
