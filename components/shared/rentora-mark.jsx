import { cn } from "@/lib/utils"

export function RentoraMark({ className }) {
  return (
    <span className={cn("relative grid size-9 place-items-center", className)}>
      <svg viewBox="0 0 48 48" className="size-full" aria-hidden="true">
        <path d="M24 2L44 13V35L24 46L4 35V13L24 2Z" fill="#7c3aed" />
        <path d="M24 2V24L44 13L24 2Z" fill="#c084fc" />
        <path d="M24 24L44 13V35L24 46V24Z" fill="#6d28d9" />
        <path d="M24 24L4 13V35L24 46V24Z" fill="#9333ea" />
        <path
          d="M24 13L34 18.5V29.5L24 35L14 29.5V18.5L24 13Z"
          fill="#0b0820"
        />
      </svg>
    </span>
  )
}
