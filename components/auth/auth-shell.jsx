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
  "Manage bookings",
  "Update your profile",
  "Access rental agreements",
]

export function AuthShell({ variant, children }) {
  const isSignup = variant === "signup"

  return (
    <main className="relative min-h-svh overflow-hidden bg-[#050318] px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(124,58,237,0.20),transparent_38%),radial-gradient(circle_at_85%_90%,rgba(109,40,217,0.18),transparent_42%)]" />

      <div className="relative mx-auto grid w-full max-w-[1180px] overflow-hidden rounded-3xl border border-[#8b5cf6]/30 bg-[#0a0620] shadow-[0_0_90px_rgba(109,40,217,0.24)] lg:min-h-[810px] lg:grid-cols-[1fr_1.12fr]">
        <Showcase variant={variant} />

        <div className="flex flex-col p-4 sm:p-6 lg:p-7">
          <div className="flex items-center justify-between gap-4">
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

          <div className="mt-4 flex flex-1 justify-center lg:mt-3">
            <div className="w-full max-w-[460px] self-start rounded-2xl border border-[#8b5cf6]/25 bg-[#0c0722]/90 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.38)] backdrop-blur-sm sm:p-6">
              {children}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function Showcase({ variant }) {
  const isSignup = variant === "signup"

  return (
    <aside className="relative hidden overflow-hidden border-[#8b5cf6]/20 lg:flex lg:flex-col lg:border-r">
      <Image
        src="https://images.pexels.com/photos/243757/pexels-photo-243757.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Camera equipment ready for a night shoot"
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0a0620]/55" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0620]/95 via-[#160a35]/45 to-[#0a0620]/95" />
      <div className="absolute inset-0 bg-[#6d28d9]/20 mix-blend-color" />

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
          Rent and access premium equipment for your projects — anytime,
          anywhere.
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
    <div className="mt-20 max-w-[340px]">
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
  )
}
