import Image from "next/image"
import Link from "next/link"

import { BrandLogo } from "@/components/home/brand-logo"

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "All Equipment", href: "#featured" },
  { label: "About Us", href: "#why-choose" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#footer" },
]

const socialLinks = [
  { label: "Facebook", href: "#", icon: FacebookIcon },
  { label: "Twitter", href: "#", icon: TwitterIcon },
  { label: "YouTube", href: "#", icon: YoutubeIcon },
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
]

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-[#8b5cf6]/20"
    >
      <Image
        src="/image/rentora-footer-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080b24]/55 via-[#080b24]/70 to-[#080b24]/90" />

      <div className="relative mx-auto w-full max-w-[1500px] px-5 py-6 md:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <BrandLogo />
            <p className="mt-1.5 text-[11px] text-white/40">
              Rent Smart. Work Better.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] text-white/55 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon

              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-white/55 transition hover:text-white"
                >
                  <Icon />
                </Link>
              )
            })}
          </div>
        </div>

        <div className="mt-4 border-t border-white/5 pt-3">
          <p className="text-right text-[11px] text-white/35">
            © 2025 RENTORA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M13.5 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8v2.8h2.5v7h3Z" />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M21.5 4.5c-.8.4-1.7.7-2.6.8.9-.6 1.6-1.5 2-2.5-.9.5-1.9.9-2.9 1.1-.9-.9-2.1-1.5-3.5-1.5-2.6 0-4.7 2.1-4.7 4.7 0 .4 0 .7.1 1.1-3.9-.2-7.4-2.1-9.7-5-.4.7-.6 1.5-.6 2.4 0 1.6.8 3.1 2.1 3.9-.8 0-1.5-.2-2.1-.6v.1c0 2.3 1.6 4.2 3.8 4.6-.4.1-.8.2-1.2.2-.3 0-.6 0-.9-.1.6 1.9 2.4 3.2 4.5 3.3-1.6 1.3-3.6 2-5.8 2-.4 0-.8 0-1.1-.1 2.1 1.3 4.6 2.1 7.3 2.1 8.7 0 13.5-7.2 13.5-13.5v-.6c.9-.7 1.7-1.5 2.3-2.4Z" />
    </svg>
  )
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
    >
      <path d="M6.5 8.5h-3V21h3V8.5ZM5 3a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 5 3Zm8.5 5.5h-2.9V21h3v-6.5c0-1.7.8-2.7 2.2-2.7 1.3 0 1.9.9 1.9 2.7V21h3v-7c0-3-1.6-4.5-4-4.5-1.8 0-2.7 1-3.1 1.6h-.1V8.5Z" />
    </svg>
  )
}
