import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  ChevronRight,
  CreditCard,
  Handshake,
  Rocket,
  Search,
  ShieldCheck,
  Store,
  TrendingUp,
  UsersRound,
} from "lucide-react"

import { cn } from "@/lib/utils"

const customerSteps = [
  {
    number: "01",
    title: "Discover Equipment",
    description: "Browse approved equipment across categories.",
    icon: Search,
  },
  {
    number: "02",
    title: "Choose & Book",
    description: "Select rental dates and quantity.",
    icon: CalendarCheck,
  },
  {
    number: "03",
    title: "Pay Securely",
    description: "Complete payment through secure checkout.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "Enjoy Your Rental",
    description: "Booking confirmed and equipment ready for the rental period.",
    icon: BadgeCheck,
  },
]

const ownerSteps = [
  {
    number: "01",
    title: "Create a Listing",
    description: "Add equipment photos, details, pricing and availability.",
    icon: Store,
  },
  {
    number: "02",
    title: "Get Admin Approval",
    description: "Your listing is reviewed before publication.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Manage Bookings",
    description: "Monitor customer rentals and booking details.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Track Performance",
    description: "View rental activity and earnings.",
    icon: TrendingUp,
  },
]

function DotPattern({ className }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute opacity-35", className)}
      style={{
        backgroundImage:
          "radial-gradient(rgba(196, 181, 253, 0.6) 1.2px, transparent 1.2px)",
        backgroundSize: "13px 13px",
      }}
    />
  )
}

function RoleHeading({ id, icon: Icon, children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white shadow-lg shadow-purple-950/40">
        <Icon className="size-5" />
      </span>

      <h2
        id={id}
        className="text-[20px] leading-tight font-semibold tracking-tight text-white sm:text-[24px]"
      >
        {children}
      </h2>

      <span className="hidden h-px flex-1 bg-gradient-to-r from-[#8b5cf6]/40 via-white/5 to-transparent sm:block" />
    </div>
  )
}

function StepCard({ step, showArrow }) {
  const Icon = step.icon

  return (
    <li className="relative">
      <article className="rentora-card group relative flex h-full flex-col items-center rounded-2xl px-4 pt-7 pb-6 text-center transition duration-300 hover:-translate-y-1">
        <span className="absolute top-3.5 left-3.5 grid size-7 place-items-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] text-[10px] font-bold text-white shadow-md shadow-purple-950/50">
          {step.number}
        </span>

        <span className="grid size-14 place-items-center rounded-full bg-[#7c3aed]/15 text-[#c4b5fd] ring-1 ring-[#8b5cf6]/30 transition group-hover:bg-[#7c3aed]/25 group-hover:text-white">
          <Icon className="size-6" />
        </span>

        <h3 className="mt-4 text-[15px] font-semibold text-white">
          {step.title}
        </h3>

        <p className="mt-1.5 max-w-[220px] text-[11.5px] leading-5 text-white/50">
          {step.description}
        </p>

        <span className="mt-auto pt-4">
          <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#c084fc]" />
        </span>
      </article>

      {showArrow ? (
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-[38px] hidden size-7 -translate-y-1/2 place-items-center rounded-full border border-[#8b5cf6]/25 bg-[#0d0a24] text-[#c4b5fd] xl:grid"
        >
          <ChevronRight className="size-4" />
        </span>
      ) : null}
    </li>
  )
}

function StepGrid({ steps }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-12">
      {steps.map((step, index) => (
        <StepCard
          key={step.number}
          step={step}
          showArrow={index < steps.length - 1}
        />
      ))}
    </ol>
  )
}

export function HowItWorksView() {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-5 py-9 md:px-8 lg:px-12 lg:py-12">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-purple-500/15 bg-gradient-to-b from-[#0b0925] via-[#080b24] to-[#070516] px-5 py-10 shadow-[0_28px_90px_-55px_rgba(124,58,237,0.65)] sm:px-8 lg:px-12 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 -z-10 size-72 rounded-full bg-[#7c3aed]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-24 -z-10 size-80 rounded-full bg-[#4c1d95]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 size-72 rounded-full bg-[#a855f7]/10 blur-3xl"
        />

        <DotPattern className="top-8 left-6 hidden size-24 lg:block" />
        <DotPattern className="top-44 right-8 hidden size-28 xl:block" />
        <DotPattern className="bottom-32 left-10 hidden size-20 lg:block" />

        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] text-white uppercase shadow-lg shadow-purple-950/40">
            How Rentora Works
          </span>

          <h1 className="mt-5 text-[32px] leading-[1.1] font-bold tracking-tight text-white sm:text-[42px] lg:text-[52px]">
            Rent smarter.{" "}
            <span className="bg-gradient-to-r from-[#d8b4fe] via-[#a855f7] to-[#7c3aed] bg-clip-text text-transparent">
              Earn easier.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[13px] leading-6 text-white/55 sm:text-[14.5px]">
            Customers can rent equipment while owners can list and manage their
            equipment.
          </p>

          <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#c084fc]" />
        </header>

        <section aria-labelledby="for-customers" className="mt-10 lg:mt-12">
          <RoleHeading id="for-customers" icon={UsersRound}>
            For Customers
          </RoleHeading>

          <StepGrid steps={customerSteps} />
        </section>

        <section aria-labelledby="for-owners" className="mt-10 lg:mt-12">
          <RoleHeading id="for-owners" icon={Store}>
            For Equipment Owners
          </RoleHeading>

          <StepGrid steps={ownerSteps} />
        </section>

        <section
          aria-label="Get started with Rentora"
          className="relative isolate mt-10 overflow-hidden rounded-2xl border border-[#a855f7]/35 bg-gradient-to-r from-[#2e1065] via-[#3b0f7a] to-[#5b21b6] shadow-[0_24px_70px_-40px_rgba(124,58,237,0.85)] lg:mt-12"
        >
          <Image
            src="/image/hero-excavator.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d0a45] via-[#25105a]/90 to-[#25105a]/25" />

          <div className="relative z-10 flex flex-col gap-5 px-5 py-6 sm:px-7 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#6d28d9] text-white shadow-lg shadow-purple-950/50">
                <Rocket className="size-6" />
              </span>

              <span
                aria-hidden="true"
                className="hidden h-12 w-px bg-white/20 sm:block"
              />

              <h2 className="text-[20px] leading-tight font-bold tracking-tight text-white sm:text-[24px] lg:text-[26px]">
                Ready to get started with{" "}
                <span className="bg-gradient-to-r from-[#d8b4fe] to-[#c084fc] bg-clip-text text-transparent">
                  Rentora?
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/all-equipment"
                className="group inline-flex items-center gap-2 rounded-full bg-[#c4b5fd] px-5 py-2.5 text-[12px] font-semibold text-[#2e1065] shadow-lg shadow-purple-950/40 transition hover:bg-white"
              >
                Explore Equipment
                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/signUp"
                className="inline-flex items-center rounded-full border border-white/35 bg-white/5 px-5 py-2.5 text-[12px] font-semibold text-white backdrop-blur transition hover:border-white/60 hover:bg-white/10"
              >
                Become an Owner
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
