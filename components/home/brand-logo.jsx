import Link from "next/link"

import { cn } from "@/lib/utils"

export function BrandLogo({ className, size = "default" }) {
  const large = size === "lg"

  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5", className)}
      aria-label="RENTORA home"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={large ? "size-10" : "size-7"}
      >
        <path d="M12 1.7 21 6.6v10.8l-9 4.9-9-4.9V6.6l9-4.9Z" fill="#7c3aed" />
        <path d="M12 1.7 21 6.6l-9 4.8-9-4.8 9-4.9Z" fill="#a78bfa" />
        <path d="M3 6.6l9 4.8v10.9l-9-4.9V6.6Z" fill="#5b21b6" />
      </svg>
      <span
        className={cn(
          "font-bold tracking-[0.12em] text-white",
          large ? "text-2xl" : "text-lg"
        )}
      >
        RENTORA
      </span>
    </Link>
  )
}
