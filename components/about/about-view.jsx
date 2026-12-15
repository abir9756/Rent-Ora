import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  CalendarHeart,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Construction,
  Cpu,
  Handshake,
  Rocket,
  Search,
  ShieldCheck,
  Store,
  Tractor,
  Truck,
  UsersRound,
} from "lucide-react"

const collage = [
  {
    label: "Photography",
    icon: Camera,
    src: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    label: "Vehicles",
    icon: Truck,
    src: "https://images.pexels.com/photos/41158056/pexels-photo-41158056.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    label: "Construction",
    icon: Construction,
    src: "https://images.pexels.com/photos/27986721/pexels-photo-27986721.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    label: "Agriculture",
    icon: Tractor,
    src: "https://images.pexels.com/photos/37386688/pexels-photo-37386688.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    label: "Event Equipment",
    icon: CalendarHeart,
    src: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    label: "Electronics",
    icon: Cpu,
    src: "https://images.pexels.com/photos/5693845/pexels-photo-5693845.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
]

const highlights = [
  { label: "One marketplace", icon: Store },
  { label: "Flexible rental periods", icon: CalendarDays },
  { label: "For owners & renters", icon: Handshake },
]

const reasons = [
  {
    title: "More access, less upfront cost",
    description: "Get the equipment you need without the high purchase cost.",
    icon: Rocket,
  },
  {
    title: "A better way for owners to earn",
    description: "Turn your idle equipment into steady income.",
    icon: UsersRound,
  },
  {
    title: "Clearer booking experience",
    description: "Book with confidence through a secure platform.",
    icon: ShieldCheck,
  },
]

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Browse a wide range of equipment.",
    icon: Search,
  },
  {
    number: "02",
    title: "Choose",
    description: "Select your rental period and place a booking.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Book",
    description: "Get confirmation and start using the equipment.",
    icon: CheckCircle2,
  },
]

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.16em] text-[#c4b5fd] uppercase">
      <span className="size-1.5 rounded-full bg-[#a855f7]" />
      {children}
    </span>
  )
}

export function AboutView() {
  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/3 -z-10 size-72 rounded-full bg-[#7c3aed]/20 blur-3xl" />

        <div className="mx-auto grid w-full max-w-[1500px] items-center gap-10 px-5 pt-10 pb-9 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:px-12 lg:pt-14">
          <div>
            <Eyebrow>About RENTORA</Eyebrow>

            <h1 className="mt-4 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Access the equipment.
              <span className="mt-1 block bg-gradient-to-r from-[#d8b4fe] via-[#a855f7] to-[#7c3aed] bg-clip-text text-transparent">
                Make it happen.
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-6 text-white/60 sm:text-base">
              RENTORA makes it easier for people to find and rent the equipment
              they need while helping owners put idle equipment to work.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/all-equipment"
                className="group inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-purple-950/50 transition hover:bg-[#8b5cf6]"
              >
                Explore Equipment
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/signUp"
                className="inline-flex items-center gap-2 rounded-full border border-[#8b5cf6]/60 px-5 py-2.5 text-[13px] font-semibold text-[#ddd6fe] transition hover:border-[#a855f7] hover:bg-[#7c3aed]/15 hover:text-white"
              >
                List Your Equipment
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {collage.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.label}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#8b5cf6]/25 bg-[#12142e]"
                >
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b24]/85 via-[#080b24]/10 to-transparent" />

                  <span className="absolute bottom-2.5 left-2.5 inline-flex max-w-[calc(100%-20px)] items-center gap-1.5 rounded-md bg-[#080b24]/80 px-2 py-1 text-[9.5px] font-medium text-white/90 backdrop-blur">
                    <Icon className="size-3 shrink-0 text-[#c4b5fd]" />
                    <span className="truncate">{item.label}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1500px] px-5 md:px-8 lg:px-12">
        <div className="grid gap-4 rounded-2xl border border-[#8b5cf6]/20 bg-white/[0.03] px-5 py-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
          {highlights.map((highlight) => {
            const Icon = highlight.icon

            return (
              <div
                key={highlight.label}
                className="flex items-center justify-center gap-2.5 px-2 py-1.5 sm:py-0"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-[#7c3aed]/20 text-[#c4b5fd]">
                  <Icon className="size-4" />
                </span>
                <span className="text-[12px] font-medium text-white/75">
                  {highlight.label}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mx-auto mt-9 w-full max-w-[1500px] px-5 md:px-8 lg:px-12">
        <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-8">
          <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-[#8b5cf6]/25 bg-[#12142e]">
            <Image
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Two people reviewing a rental booking together"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b24]/75 via-transparent to-transparent" />
          </div>

          <div className="flex flex-col justify-center">
            <Eyebrow>Why RENTORA exists</Eyebrow>

            <h2 className="mt-3 max-w-xl text-[26px] leading-tight font-bold tracking-tight text-white sm:text-[32px]">
              Reducing the friction of equipment rental.
            </h2>

            <p className="mt-3 max-w-2xl text-[13px] leading-6 text-white/55 sm:text-sm">
              We started RENTORA with a simple idea — to make equipment rental
              easier, more transparent, and more accessible for everyone.
              Whether you’re a business, a creator, or a homeowner, RENTORA
              helps you find the right equipment or reach the right customers.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {reasons.map((reason) => {
                const Icon = reason.icon

                return (
                  <article
                    key={reason.title}
                    className="rentora-card rounded-xl p-4 transition"
                  >
                    <span className="grid size-9 place-items-center rounded-lg bg-[#7c3aed]/20 text-[#c084fc] ring-1 ring-[#a855f7]/25">
                      <Icon className="size-[18px]" />
                    </span>
                    <h3 className="mt-3 text-[12.5px] leading-5 font-semibold text-white">
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-5 text-white/50">
                      {reason.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="rentora-glow mt-9 border-y border-white/5 py-8">
        <div className="mx-auto grid w-full max-w-[1500px] items-center gap-6 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-10 lg:px-12">
          <div>
            <Eyebrow>How RENTORA works</Eyebrow>
            <h2 className="mt-3 text-[26px] leading-tight font-bold tracking-tight text-white sm:text-[30px]">
              Simple. Fast. Reliable.
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <div key={step.number} className="relative">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-10 place-items-center rounded-full border border-[#8b5cf6]/35 bg-[#12102e] text-[#c4b5fd]">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-[#a78bfa]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[13px] font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 max-w-[210px] text-[11px] leading-5 text-white/50">
                    {step.description}
                  </p>

                  {index < steps.length - 1 ? (
                    <ArrowRight className="absolute top-5 -right-4 hidden size-4 text-[#a855f7]/60 sm:block" />
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1600px] px-4 py-7 md:px-6 lg:px-8 lg:py-9">
        <div className="relative isolate overflow-hidden rounded-2xl border border-[#a855f7]/40 bg-[#4c1d95] px-5 py-6 sm:px-7">
          <Image
            src="/image/rentora-why-choose-bg.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1500px, 100vw"
            className="object-cover object-[center_75%]"
          />
          <div className="absolute inset-0 bg-[#6d28d9]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#4c1d95]/95 via-[#5b21b6]/60 to-transparent" />

          <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl text-[22px] leading-tight font-semibold tracking-tight text-white sm:text-[26px]">
              The right equipment changes{" "}
              <span className="text-[#e9d5ff]">what’s possible.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/all-equipment"
                className="group inline-flex items-center gap-2 rounded-full bg-[#c4b5fd] px-5 py-2 text-[12px] font-semibold text-[#2e1065] shadow-lg shadow-purple-950/30 transition hover:bg-white"
              >
                Browse Equipment
                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/signUp"
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-5 py-2 text-[12px] font-semibold text-white/90 backdrop-blur transition hover:border-white/60 hover:bg-white/10"
              >
                Become an Owner
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
