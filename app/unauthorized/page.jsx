"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Home } from "lucide-react"

function RentoraLogo() {
  return (
    <Link
      href="/"
      aria-label="RENTORA home"
      className="group inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-90"
    >
      <svg viewBox="0 0 44 44" aria-hidden="true" className="size-10 shrink-0">
        <path
          d="M4 21 22 6l18 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
        />
        <rect
          x="12.5"
          y="23"
          width="8"
          height="8"
          rx="1.2"
          className="fill-[#8b5cf6]"
        />
        <rect
          x="23.5"
          y="23"
          width="8"
          height="8"
          rx="1.2"
          className="fill-[#8b5cf6]"
        />
        <rect
          x="12.5"
          y="33.5"
          width="8"
          height="8"
          rx="1.2"
          className="fill-[#8b5cf6]"
        />
        <rect
          x="23.5"
          y="33.5"
          width="8"
          height="8"
          rx="1.2"
          className="fill-[#8b5cf6]"
        />
      </svg>

      <span className="text-[22px] font-bold tracking-wide text-white sm:text-[24px]">
        RENT<span className="text-[#8b5cf6]">ORA</span>
      </span>
    </Link>
  )
}

export default function UnauthorizedPage() {
  const router = useRouter()

  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back()
      return
    }

    router.push("/")
  }

  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-[#080b24] text-white">
      <Image
        src="/image/unauthorized.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#080b24]/25 via-[#080b24]/35 to-[#080b24]/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(8,11,36,0.72)_100%)]"
      />

      <div className="pointer-events-none absolute -top-32 -left-32 -z-10 size-80 rounded-full bg-[#7c3aed]/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-96 rounded-full bg-[#4f46e5]/20 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-1 flex-col px-5 py-7 sm:px-8 sm:py-9 lg:px-12">
        <header>
          <RentoraLogo />
        </header>

        <section className="flex flex-1 flex-col items-center justify-end pt-16 pb-2 text-center sm:pb-4">
          <div className="flex flex-col items-center">
            <h1 className="text-[38px] leading-[1.05] font-bold tracking-tight text-white drop-shadow-[0_6px_30px_rgba(8,11,36,0.9)] sm:text-[56px] lg:text-[68px]">
              Unauthorized{" "}
              <span className="bg-gradient-to-r from-[#c4b5fd] via-[#a78bfa] to-[#8b5cf6] bg-clip-text text-transparent">
                Access
              </span>
            </h1>

            <div className="mt-4 space-y-1.5 text-[13px] leading-relaxed text-white/70 sm:text-[15.5px] lg:text-[17px]">
              <p>You don&apos;t have permission to view this page.</p>
              <p>
                Please contact the administrator if you believe this is an
                error.
              </p>
            </div>

            <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:gap-4">
              <Link
                href="/"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#6d28d9] px-7 text-[12.5px] font-semibold text-white shadow-[0_12px_35px_-10px_rgba(124,58,237,0.9)] ring-1 ring-white/15 transition duration-200 hover:-translate-y-0.5 hover:from-[#9f7aea] hover:via-[#8b5cf6] hover:to-[#7c3aed] hover:shadow-[0_16px_45px_-10px_rgba(124,58,237,1)] sm:h-12 sm:w-auto sm:text-[13.5px]"
              >
                <Home className="size-4" />
                Go to Home
              </Link>

              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#8b5cf6]/55 bg-[#0b0d2b]/55 px-7 text-[12.5px] font-semibold text-white/85 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#a78bfa]/80 hover:bg-[#151437]/70 hover:text-white sm:h-12 sm:w-auto sm:text-[13.5px]"
              >
                <ArrowLeft className="size-4" />
                Go Back
              </button>
            </div>
          </div>

          <footer className="mt-9 flex w-full max-w-xl items-center justify-center gap-4 sm:mt-12">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
            <p className="text-center text-[9.5px] font-medium tracking-[0.26em] text-white/40 uppercase sm:text-[10.5px]">
              Rentora <span className="mx-1 text-white/25">•</span> Rent Smart.
              Work Better.
            </p>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
          </footer>
        </section>
      </div>
    </main>
  )
}
