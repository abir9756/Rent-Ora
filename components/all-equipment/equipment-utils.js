import { remoteImageHosts } from "@/lib/remote-images"

const allowedImageHosts = new Set(remoteImageHosts)

const fallbackImages = {
  "Construction Equipment":
    "https://images.pexels.com/photos/27986721/pexels-photo-27986721.jpeg?auto=compress&cs=tinysrgb&w=900",
  "Photography Equipment":
    "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=900",
  "Vehicles & Transportation":
    "https://images.pexels.com/photos/41158056/pexels-photo-41158056.jpeg?auto=compress&cs=tinysrgb&w=900",
  "Agriculture Equipment":
    "https://images.pexels.com/photos/37386688/pexels-photo-37386688.jpeg?auto=compress&cs=tinysrgb&w=900",
  Electronics:
    "https://images.pexels.com/photos/5693845/pexels-photo-5693845.jpeg?auto=compress&cs=tinysrgb&w=900",
}

const categoryMeta = {
  "Construction Equipment": {
    label: "Construction",
    className: "bg-amber-400/15 text-amber-300",
  },
  "Photography Equipment": {
    label: "Photography",
    className: "bg-sky-500/15 text-sky-300",
  },
  "Vehicles & Transportation": {
    label: "Transportation",
    className: "bg-blue-500/15 text-blue-300",
  },
  "Agriculture Equipment": {
    label: "Agriculture",
    className: "bg-emerald-500/15 text-emerald-300",
  },
  Electronics: {
    label: "Electronics",
    className: "bg-violet-500/15 text-violet-300",
  },
}

export function getFallbackEquipmentImage(category) {
  return fallbackImages[category] ?? fallbackImages["Construction Equipment"]
}

export function getEquipmentImage(item) {
  const image =
    typeof item?.equipmentImage === "string" ? item.equipmentImage.trim() : ""

  // Always prefer the image stored by the owner / returned by the API.
  return image || getFallbackEquipmentImage(item?.category)
}

export function shouldUnoptimizeEquipmentImage(src) {
  if (typeof src !== "string" || src.trim() === "") {
    return true
  }

  if (src.startsWith("data:") || src.startsWith("blob:")) {
    return true
  }

  let parsed

  try {
    parsed = new URL(src)
  } catch {
    return true
  }

  // next/image can only optimize the configured hosts, so anything else is
  // served as-is by the browser.
  return parsed.protocol !== "https:" || !allowedImageHosts.has(parsed.hostname)
}

export function getCategoryMeta(category) {
  return (
    categoryMeta[category] ?? {
      label: category ?? "Equipment",
      className: "bg-white/10 text-white/70",
    }
  )
}

export function formatPrice(value) {
  return `৳${Number(value ?? 0).toLocaleString("en-US")}`
}

export function getRating(item) {
  const key = `${item?._id ?? ""}${item?.equipmentName ?? ""}`
  let hash = 0

  for (let index = 0; index < key.length; index += 1) {
    hash = (hash * 31 + key.charCodeAt(index)) >>> 0
  }

  return {
    score: (4.5 + (hash % 5) * 0.1).toFixed(1),
    reviews: 12 + (hash % 88),
  }
}

export function getStatusMeta(status) {
  const normalized = (status ?? "").toLowerCase()

  if (normalized === "available" || normalized === "approved") {
    return { label: "Available", className: "bg-emerald-500 text-white" }
  }

  if (normalized === "rented") {
    return { label: "Rented", className: "bg-rose-500 text-white" }
  }

  if (normalized === "pending") {
    return { label: "Pending", className: "bg-amber-400 text-[#2a1a00]" }
  }

  return {
    label: status || "Available",
    className: "bg-[#7c3aed] text-white",
  }
}
