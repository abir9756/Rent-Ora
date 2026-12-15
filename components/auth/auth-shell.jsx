import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  Headphones,
  Rocket,
  ShieldCheck,
  Zap,
} from "lucide-react"

import { BrandLogo } from "@/components/home/brand-logo"

const signupFeatures = [
  { icon: Zap, label: "Rent Easily Anytime, Anywhere" },
  { icon: ShieldCheck, label: "Trusted & Reliable Equipment" },
  { icon: Headphones, label: "24/7 Support Always Here" },
]

const signinBullets = [
  "Track your rentals",
  "Manage favorites",
  "Update your profile",
  "Explore more equipment",
]

export function AuthShell({ variant, children }) {
  const isSignup = variant === "signup"

  return (
    <main className="relative min-h-svh overflow-hidden bg-[#050318] px-3 py-4 text-white sm:px-4 lg:px-6 lg:py-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(124,58,237,0.24),transparent_38%),radial-gradient(circle_at_88%_92%,rgba(109,40,217,0.20),transparent_42%)]" />

      <div className="relative mx-auto grid min-h-[calc(100svh-32px)] w-full max-w-[1180px] overflow-hidden rounded-[24px] border border-[#8b5cf6]/30 bg-[#0a0620] shadow-[0_0_90px_rgba(109,40,217,0.24)] lg:min-h-[calc(100svh-40px)] lg:grid-cols-[1fr_1.06fr]">
        <Showcase variant={variant} />

        <section className="flex flex-col p-4 sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <BrandLogo className="lg:hidden" />

            <p className="ml-auto text-[11.5px] text-white/55">
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <Link
                href={isSignup ? "/signIn" : "/signUp"}
                className="group inline-flex items-center gap-1 font-medium text-[#a855f7] transition hover:text-white"
              >
                {isSignup ? "Sign In" : "Sign Up"}
                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
              </Link>
            </p>
          </div>

          <div className="flex flex-1 items-center justify-center py-5 lg:py-3">
            <div className="w-full max-w-[470px] rounded-2xl border border-[#8b5cf6]/25 bg-[#0c0722]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.38)] backdrop-blur-sm sm:p-6">
              {children}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

function Showcase({ variant }) {
  const isSignup = variant === "signup"

  return (
    <aside className="relative hidden overflow-hidden border-[#8b5cf6]/20 lg:flex lg:flex-col lg:border-r">
      <Image
        src="/image/rentora-bg.png"
        alt="Equipment warehouse lit with purple light"
        fill
        priority
        sizes="(min-width: 1024px) 48vw, 100vw"
        className="object-cover object-[72%_center]"
      />
      <div className="absolute inset-0 bg-[#0a0620]/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0620]/90 via-[#160a35]/30 to-[#0a0620]/92" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0620]/85 via-transparent to-[#0a0620]/45" />

      <div className="relative z-10 flex h-full flex-col p-8 xl:p-10">
        <BrandLogo size="lg" />

        {isSignup ? <SignupShowcase /> : <SigninShowcase />}
      </div>
    </aside>
  )
}

function SignupShowcase() {
  return (
    <>
      <div className="mt-14 max-w-[370px]">
        <p className="text-[15px] font-medium text-[#c084fc]">Join RENTORA</p>
        <h2 className="mt-2 text-[38px] leading-[1.06] font-bold tracking-tight text-white xl:text-[42px]">
          Build Your Equipment Rental Journey
        </h2>
        <p className="mt-4 max-w-[320px] text-[13px] leading-5 text-white/70">
          Create your account and access the best equipment rental marketplace.
        </p>
      </div>

      <div className="mt-auto grid grid-cols-3 gap-2 pt-10">
        {signupFeatures.map((feature) => {
          const Icon = feature.icon

          return (
            <div
              key={feature.label}
              className="rounded-xl border border-white/10 bg-[#0a0620]/70 px-2.5 py-3 text-center backdrop-blur-sm"
            >
              <Icon className="mx-auto size-4 text-[#c084fc]" />
              <p className="mt-2 text-[10px] leading-3.5 text-white/65">
                {feature.label}
              </p>
            </div>
          )
        })}
      </div>
    </>
  )
}

function SigninShowcase() {
  return (
    <>
      <div className="mt-20 max-w-[350px]">
        <span className="grid size-11 place-items-center rounded-xl bg-[#7c3aed]/20 text-[#c084fc] ring-1 ring-[#a855f7]/25">
          <Rocket className="size-5" />
        </span>

        <h2 className="mt-5 text-[38px] leading-[1.06] font-bold tracking-tight text-white xl:text-[42px]">
          Welcome Back!
        </h2>
        <p className="mt-3 max-w-[300px] text-[13px] leading-5 text-white/70">
          Sign in to access your account and manage your rentals.
        </p>

        <ul className="mt-8 space-y-4">
          {signinBullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-white">
                <Check className="size-3.5" />
              </span>
              <span className="text-[13px] text-white/80">{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-auto pt-10 text-[11px] text-white/40">
        Your trusted equipment rental marketplace.
      </p>
    </>
  )
}
