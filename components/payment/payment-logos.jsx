import { CreditCard } from "lucide-react"

import { cn } from "@/lib/utils"

export function VisaMark({ className }) {
  return (
    <span
      aria-label="Visa"
      className={cn(
        "inline-flex h-4 items-center rounded-[3px] bg-white px-1 text-[6.5px] font-black tracking-tight text-[#1a1f71] italic",
        className
      )}
    >
      VISA
    </span>
  )
}

export function MastercardMark({ className }) {
  return (
    <span
      aria-label="Mastercard"
      className={cn("inline-flex items-center", className)}
    >
      <span className="size-4 rounded-full bg-[#eb001b]" />
      <span className="-ml-1.5 size-4 rounded-full bg-[#f79e1b] opacity-90" />
    </span>
  )
}

export function BkashMark({ className }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-label="bKash"
      className={cn("size-6", className)}
    >
      <path
        d="M4.5 18.2C4.5 11.5 9.4 6 15.6 6c3.5 0 6.6 1.6 8.7 4.2l4.2-1-3 4.6c.2.9.3 1.8.3 2.8 0 6.7-4.9 12.2-11.1 12.2S4.5 24.9 4.5 18.2Z"
        fill="#e2136e"
      />
      <path d="M9.4 16.4h10.9l-1.8 3.9H9.4z" fill="#fff" />
    </svg>
  )
}

export function NagadMark({ className }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-label="Nagad"
      className={cn("size-6", className)}
    >
      <circle cx="16" cy="16" r="13" fill="#f6921e" />
      <path
        d="M10 21.5c3.6-1.6 5.4-4.6 5.6-8.6 2.5 1.5 3.9 3.9 4 7.2 2-1.3 3-3.3 3.1-6 1.9 2.1 2.8 4.4 2.6 6.9-2.7 4.4-8.8 5.4-15.3.5Z"
        fill="#fff"
      />
    </svg>
  )
}

export function PaymentMethodIcon({ methodId, className }) {
  if (methodId === "bkash") {
    return <BkashMark className={cn("size-7", className)} />
  }

  if (methodId === "nagad") {
    return <NagadMark className={cn("size-7", className)} />
  }

  return (
    <span
      className={cn(
        "grid size-7 place-items-center rounded-md bg-[#1e1b4b] text-[#a78bfa]",
        className
      )}
    >
      <CreditCard className="size-4" />
    </span>
  )
}
