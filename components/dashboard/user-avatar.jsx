"use client"

import { useState } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

export function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)

  if (parts.length === 0) {
    return "U"
  }

  return `${parts[0][0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase()
}

export function UserAvatar({ name, image, size = 40, className }) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(image) && !failed

  return (
    <span
      className={cn(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#4c1d95] font-semibold text-white ring-1 ring-white/10",
        className
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.36)),
      }}
    >
      {showImage ? (
        <Image
          src={image}
          alt={name ? `${name} avatar` : "User avatar"}
          width={size}
          height={size}
          unoptimized
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        getInitials(name)
      )}
    </span>
  )
}
