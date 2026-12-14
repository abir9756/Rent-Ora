"use client"

import { useState } from "react"
import Image from "next/image"

import { shouldUnoptimizeEquipmentImage } from "@/components/all-equipment/equipment-utils"

// Renders the image provided by the owner / API as-is. Images from hosts that
// next/image cannot optimize (or base64 data URLs) are served unoptimized, and
// a category photo is used only if the provided image fails to load.
export function EquipmentImage({ src, fallbackSrc, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const failed = failedSrc === src
  const resolvedSrc = failed && fallbackSrc ? fallbackSrc : src

  return (
    <Image
      {...props}
      src={resolvedSrc}
      alt={alt}
      unoptimized={shouldUnoptimizeEquipmentImage(resolvedSrc)}
      onError={() => {
        if (src !== fallbackSrc) {
          setFailedSrc(src)
        }
      }}
    />
  )
}
